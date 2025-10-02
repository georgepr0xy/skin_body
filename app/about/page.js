import ConfidenceSection from "@/components/about/confidence";
import ConsultationCTA from "@/components/about/consultation";
import ExpertTeam from "@/components/about/experts";
import RadiantJourneySection from "@/components/about/journey";
import SkincareExperts from "@/components/SkinExpert";
import React from "react";
import Image from "next/image";

const About=()=>{
    return (
        <div>
            <h1>About</h1>
        </div>
    );
};


export default function about() {
  return (
    <><RadiantJourneySection/>
    <ConfidenceSection/><ExpertTeam/><ConsultationCTA/></>
    
  );       
};
