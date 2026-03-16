"use client";

import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, Plus, Rocket, HelpCircle, Briefcase } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProblemSolutionCards } from "@/components/admin/problem-solution-cards";

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/landing-content")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch data:", err);
        setIsLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/landing-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setMessage({ type: "success", text: "Dashboard updated successfully!" });
      } else {
        throw new Error("Failed up update");
      }
    } catch (error) {
      setMessage({ type: "error", text: "Something went wrong. Please try again." });
    } finally {
      setIsSaving(false);
    }
  };

  const updateHero = (field: string, value: string) => {
    setData((prev: any) => ({
      ...prev,
      hero: { ...prev.hero, [field]: value },
    }));
  };

  const updateCard = (index: number, field: string, value: string) => {
    const newCards = [...data.problemSolution];
    newCards[index] = { ...newCards[index], [field]: value };
    setData((prev: any) => ({ ...prev, problemSolution: newCards }));
  };

  const addCard = () => {
    const newCard = {
      id: Date.now(),
      prob: "New Problem",
      sol: "New Solution",
      color: "from-blue-600/20",
    };
    setData((prev: any) => ({
      ...prev,
      problemSolution: [...prev.problemSolution, newCard],
    }));
  };

  const removeCard = (index: number) => {
    const newCards = data.problemSolution.filter((_: any, i: number) => i !== index);
    setData((prev: any) => ({ ...prev, problemSolution: newCards }));
  };

  const updateFeature = (index: number, field: string, value: string) => {
    const newFeatures = [...data.features];
    newFeatures[index] = { ...newFeatures[index], [field]: value };
    setData((prev: any) => ({ ...prev, features: newFeatures }));
  };

  if (isLoading) return <div className="min-h-screen bg-[#050510] flex items-center justify-center text-white italic">Loading Admin...</div>;
  if (!data) return <div className="min-h-screen bg-[#050510] flex items-center justify-center text-white">Error loading data.</div>;

  return (
    <div className="min-h-screen bg-[#050510] text-white p-6 md:p-12 font-sans overflow-y-auto overflow-x-hidden">
      <div className="max-w-5xl mx-auto space-y-12 pb-24">
        <div className="flex justify-between items-center">
          <div className="space-y-1">
            <Link href="/" className="text-gray-400 hover:text-white flex items-center gap-2 text-sm transition-colors mb-4">
              <ArrowLeft className="h-4 w-4" /> Back to Live Site
            </Link>
            <h1 className="text-4xl font-black tracking-tighter">AURA <span className="text-primary italic">ADMIN</span></h1>
          </div>
          <Button 
            onClick={handleSave} 
            disabled={isSaving}
            className="h-12 px-8 rounded-full bg-primary hover:bg-primary/90 text-white font-bold flex gap-2 shadow-[0_0_20px_rgba(138,43,226,0.3)]"
          >
            {isSaving ? "Saving..." : <><Save className="h-4 w-4" /> Save Changes</>}
          </Button>
        </div>

        {message && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl border ${message.type === "success" ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" : "bg-red-500/10 border-red-500/20 text-red-400"}`}
          >
            {message.text}
          </motion.div>
        )}

        {/* Hero Section */}
        <section className="glass-card p-8 rounded-[2rem] space-y-8 border-white/5 relative overflow-hidden">
          <div className="flex items-center gap-3 text-primary mb-2">
            <Rocket className="h-6 w-6" />
            <h2 className="text-xl font-bold uppercase tracking-widest">Hero Section</h2>
          </div>
          <div className="grid gap-6">
            <div className="space-y-2">
              <Label htmlFor="hero-title" className="text-gray-400">Headline</Label>
              <Input 
                id="hero-title"
                value={data.hero.title}
                onChange={(e) => updateHero("title", e.target.value)}
                className="bg-white/5 border-white/10 h-12 text-lg focus:border-primary/50 transition-colors"
                placeholder="Execution Does."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hero-subtitle" className="text-gray-400">Subtitle</Label>
              <Input 
                id="hero-subtitle"
                value={data.hero.subtitle}
                onChange={(e) => updateHero("subtitle", e.target.value)}
                className="bg-white/5 border-white/10 h-12 text-gray-300 focus:border-primary/50 transition-colors"
                placeholder="Aura helps turn ideas..."
              />
            </div>
          </div>
        </section>

        {/* Problem/Solution Section */}
        <section className="space-y-6 overflow-visible">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 text-primary">
              <HelpCircle className="h-6 w-6" />
              <h2 className="text-xl font-bold uppercase tracking-widest text-white">Problem & Solution Cards</h2>
            </div>
            <Button 
              onClick={addCard}
              variant="outline" 
              className="rounded-full border-white/10 hover:bg-white/5 gap-2"
            >
              <Plus className="h-4 w-4" /> Add Card
            </Button>
          </div>

          {/* 
            FIX: Extracted to ProblemSolutionCards for cleaner layout isolation.
            Container has overflow-y: auto and proper relative bounds.
          */}
          <ProblemSolutionCards 
            cards={data.problemSolution} 
            onUpdate={updateCard} 
            onRemove={removeCard} 
          />
        </section>

        {/* Features Section */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 text-primary">
            <Briefcase className="h-6 w-6" />
            <h2 className="text-xl font-bold uppercase tracking-widest text-white">Features List</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.features.map((feature: any, index: number) => (
              <div key={index} className="glass-card p-6 rounded-2xl border-white/5 space-y-4 bg-white/[0.02]">
                <div className="space-y-1">
                  <Label className="text-gray-500 text-[10px] uppercase font-bold">Feature {index + 1}</Label>
                  <Input 
                    value={feature.title}
                    onChange={(e) => updateFeature(index, "title", e.target.value)}
                    className="bg-white/5 border-white/10"
                    placeholder="Feature title"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-gray-500 text-[10px] uppercase font-bold">Description</Label>
                  <Input 
                    value={feature.desc}
                    onChange={(e) => updateFeature(index, "desc", e.target.value)}
                    className="bg-white/5 border-white/10 text-sm"
                    placeholder="Feature description"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-12 border-t border-white/5">
          <p className="text-center text-gray-500 text-sm italic">
            Changes are saved to <span className="text-gray-300">landing-content.json</span>. Please refresh the live site after saving.
          </p>
        </section>
      </div>
    </div>
  );
}
