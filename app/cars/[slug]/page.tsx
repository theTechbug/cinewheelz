import Link from "next/link";
import { notFound } from "next/navigation";
import { cars as starterCars } from "@/data/cars";
import { supabase } from "@/lib/supabase";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import VariantExplorer from "@/components/car-variant-explorer";

export const revalidate = 300;
export const dynamicParams = true;
export function generateStaticParams() { return starterCars.map(car => ({ slug: car.slug })); }

type Spec = { category: string; label: string; value: string; sort_order: number; source_name?: string | null; source_url?: string | null; variant_id?: string | null };
type Feature = { id: string; variant_id: string | null; category: string; feature_name: string; availability: string; details: string | null; source_name: string | null; source_url: string | null };
type Colour = { id: string; colour_name: string; finish: string | null; is_dual_tone: boolean; image_url: string | null; source_name: string | null; source_url: string | null };
type Ownership = { variant_id: string | null; detail_type: string; title: string; value: string; terms: string | null; source_name: string | null; source_url: string | null };

export default async function CarDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let car: any = starterCars.find(item => item.slug === slug) ?? null;
  let specs: Spec[] = [];
  let variants: any[] = [];
  let features: Feature[] = [];
  let colours: Colour[] = [];
  let ownership: Ownership[] = [];
  if (supabase) {
    const { data } = await supabase.from("cars")
      .select("id,name,slug,segment,body_type,fuel_types,short_description,overview,brands(name)")
      .eq("slug", slug).eq("is_published", true).maybeSingle();
    if (data) {
      const brand = Array.isArray(data.brands) ? data.brands[0]?.name : (data.brands as any)?.name;
      car = { id:data.id, slug:data.slug, brand:brand ?? "Brand", name:data.name, segment:data.segment ?? "Car", body:data.body_type ?? "Other", fuel:data.fuel_types ?? [], note:data.short_description ?? data.overview ?? "Explore this model on CineWheelz." };
      const [specResult, variantResult, featureResult, colourResult, ownershipResult] = await Promise.all([
        supabase.from("specifications").select("category,label,value,sort_order,source_name,source_url,variant_id").eq("car_id", data.id).order("sort_order"),
        supabase.from("variants").select("id,name,fuel_type,transmission,engine_cc,power_ps,torque_nm,mileage_claimed,battery_kwh,range_km,ex_showroom_price,source_name,source_url").eq("car_id", data.id).eq("is_published", true).order("name"),
        supabase.from("car_features").select("id,variant_id,category,feature_name,availability,details,source_name,source_url").eq("car_id", data.id).order("sort_order"),
        supabase.from("car_colours").select("id,colour_name,finish,is_dual_tone,image_url,source_name,source_url").eq("car_id", data.id).eq("is_published", true).order("colour_name"),
        supabase.from("car_ownership_details").select("variant_id,detail_type,title,value,terms,source_name,source_url").eq("car_id", data.id).order("detail_type")
      ]);
      specs = (specResult.data ?? []) as Spec[];
      variants = variantResult.data ?? [];
      features = (featureResult.data ?? []) as Feature[];
      colours = (colourResult.data ?? []) as Colour[];
      ownership = (ownershipResult.data ?? []) as Ownership[];
    }
  }
  if (!car) notFound();

  const commonSpecs = specs.filter((spec) => !spec.variant_id);
  const variantSpecs = specs.reduce<Record<string, Spec[]>>((all, spec) => {
    if (spec.variant_id) (all[spec.variant_id] ??= []).push(spec);
    return all;
  }, {});

  return <><SiteHeader/><main className="mx-auto min-h-[70vh] max-w-[1200px] px-5 py-14 sm:px-9 sm:py-20">
    <Link href="/cars" className="text-xs font-bold uppercase tracking-widest text-black/45">← All cars</Link>
    <p className="eyebrow mt-12 text-olive">{car.brand} / {car.segment}</p><h1 className="display-title mt-4">{car.name}<span className="text-olive">.</span></h1>
    <p className="mt-5 max-w-2xl text-lg leading-8 text-black/55">{car.note}</p>
    <div className="mt-12 grid gap-px bg-black/10 sm:grid-cols-3">
      <div className="bg-paper p-6"><p className="eyebrow text-black/40">BODY STYLE</p><p className="mt-3 text-2xl font-black">{car.body}</p></div>
      <div className="bg-paper p-6"><p className="eyebrow text-black/40">FUEL OPTIONS</p><p className="mt-3 text-lg font-bold">{car.fuel.join(" · ")}</p></div>
      <div className="bg-paper p-6"><p className="eyebrow text-black/40">PRICE & VARIANTS</p><p className="mt-3 text-sm leading-6 text-black/55">Select a variant below to view its exact available specifications. Prices appear only when verified.</p></div>
    </div>

    {dataAvailableFallback(car) && <VariantExplorer variants={variants} commonSpecs={commonSpecs} variantSpecs={variantSpecs} features={features} colours={colours} ownership={ownership} />}

    <div className="mt-12 flex flex-wrap gap-3"><Link href="/compare" className="bg-ink px-5 py-3 text-xs font-bold uppercase tracking-wider text-white">Compare cars ↗</Link><Link href="/tools/on-road-price" className="border border-black/20 px-5 py-3 text-xs font-bold uppercase tracking-wider">Price calculator ↗</Link></div>
  </main><SiteFooter/></>;
}

function dataAvailableFallback(car: any) {
  return Boolean(car);
}
