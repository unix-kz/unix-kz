"use client";

import React, { useEffect, useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EstimatorSection } from "@/components/EstimatorSection";
import { ContactSection } from "@/components/ContactSection";
import { api } from "@/lib/api";
import { FALLBACK_PROJECTS, FALLBACK_SERVICES } from "@/lib/fallbackData";
import { ProjectItem, ServiceItem } from "@/lib/types";

export default function HomePage() {
  const [services, setServices] = useState<ServiceItem[]>(FALLBACK_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(FALLBACK_PROJECTS);

  useEffect(() => {
    api
      .getServices()
      .then((data) => {
        if (data.length > 0) setServices(data);
      })
      .catch(() => {});

    api
      .getProjects()
      .then((data) => {
        if (data.length > 0) setProjects(data);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <HeroSection />
      <ServicesSection services={services} />
      <ProjectsSection projects={projects} />
      <EstimatorSection />
      <ContactSection />
    </>
  );
}
