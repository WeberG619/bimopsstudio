import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Home,
  Ruler,
  Layers,
  CheckCircle2,
  ClipboardList,
  PencilRuler,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const staggerItem = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Tell Us About the Job",
    description:
      "Send the address, a few photos, and what you want to build or repair. Old plans or a survey help if you have them.",
  },
  {
    step: "02",
    icon: Ruler,
    title: "We Measure and Draw",
    description:
      "We document what is there today and draw the work to the current Florida Building Code, under the direction of a Florida-licensed engineer or architect.",
  },
  {
    step: "03",
    icon: PencilRuler,
    title: "You Get a Permit-Ready Set",
    description:
      "Clean, complete sheets for the permit counter. If the reviewer comes back with comments, we revise them.",
  },
];

const useCases = [
  { icon: Home, label: "Storm repair and rebuild drawings for homes" },
  { icon: Layers, label: "Additions, lanais, and renovations" },
  { icon: Ruler, label: "As-built drawings of existing buildings" },
  { icon: ClipboardList, label: "Drawings for raising a home above flood level" },
];

const checklist = [
  "Floor plans, elevations, sections, and details",
  "Drawn to the current Florida Building Code",
  "Directed and sealed by a Florida-licensed engineer or architect, as Lee County requires",
  "Revisions after plan review comments",
  "Quote and delivery date by email before any work",
  "Local, here in Lee County",
];

const areas = [
  "Fort Myers",
  "Cape Coral",
  "Lehigh Acres",
  "Estero",
  "Bonita Springs",
  "Fort Myers Beach",
];

export default function PermitDrawingsLeeCounty() {
  return (
    <Layout
      title="Permit Drawings in Lee County, FL | Fort Myers, Cape Coral | BIM Ops Studio"
      description="Permit drawings and as-builts for homes in Lee County, Florida. Storm repair, rebuilds, additions, and lanais in Fort Myers, Cape Coral, and Lehigh Acres. Quoted per project."
    >
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/blueprint-detail.jpg"
            alt="Permit drawing detail for a home in Lee County, Florida"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B2A]/95 via-[#0A1B2A]/90 to-[#0A1B2A]/70" />
        </div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10 pt-32 pb-20">
          <motion.div {...fadeInUp} className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Permit Drawings in <span className="text-amber-500">Lee County</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              Repairing after a storm, raising a home, or adding on? We draw the
              plans the permit office needs, for homeowners and contractors in
              Fort Myers, Cape Coral, and Lehigh Acres.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                <Link href="/contact/">
                  Get a Quote <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div {...fadeInUp} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How It Works
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Three steps from your idea to drawings you can submit.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <motion.div key={s.step} {...staggerItem}>
                <Card className="bg-slate-900 border-slate-800 h-full">
                  <CardContent className="p-8">
                    <div className="text-amber-500 text-sm font-bold mb-4">{s.step}</div>
                    <s.icon className="h-10 w-10 text-amber-500 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-3">{s.title}</h3>
                    <p className="text-slate-400">{s.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we draw */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                What We Draw
              </h2>
              <div className="space-y-4">
                {useCases.map((u) => (
                  <div key={u.label} className="flex items-start gap-3">
                    <u.icon className="h-6 w-6 text-amber-500 mt-0.5 shrink-0" />
                    <p className="text-slate-300">{u.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div {...fadeInUp} className="relative h-80 rounded-xl overflow-hidden">
              <Image
                src="/images/construction-docs.jpg"
                alt="Construction drawings for a residential permit"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What You Get
            </h2>
            <p className="text-slate-400">
              Twenty years of drafting construction documents, now working
              locally in Southwest Florida.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 gap-4">
            {checklist.map((item) => (
              <motion.div key={item} {...staggerItem} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-amber-500 mt-0.5 shrink-0" />
                <p className="text-slate-300">{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas served */}
      <section className="py-16 bg-slate-900">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Areas We Serve
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {areas.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-slate-300"
                >
                  <MapPin className="h-4 w-4 text-amber-500" />
                  {a}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div {...fadeInUp}>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Need Drawings for a Permit?
            </h2>
            <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
              Send the address and a few photos. We&apos;ll come back with a
              quote and a delivery date before any work starts.
            </p>
            <Button asChild size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
              <Link href="/contact/">
                Send Us Your Project <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
