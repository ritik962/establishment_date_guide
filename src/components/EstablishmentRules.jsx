import { useState } from "react";
import { RULES } from "../constants";
import Header from "./Header";
import RuleExplorer from "./RuleExplorer";
import DecisionHelper from "./DecisionHelper";
import PriorityOrder from "./PriorityOrder";
const EstablishmentRules = () => {
  const [activeRule, setActiveRule] = useState(RULES[0].id);
  const [scenario, setScenario] = useState({
    isSchool: true,
    offersHighSchool: true,
    hasHighSchoolDate: true,
    hasEstAndOpen: false,
    isMerger: false,
    movedLocation: false,
    statusChanged: false,
  });

  return (
    <div className="min-h-screen text-slate-900">
      <section className="relative overflow-hidden px-6 pb-12 pt-16 sm:px-10 lg:px-16">
        <div className="absolute -left-10 top-8 h-44 w-44 rounded-full bg-emerald-200 blur-3xl" />
        <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-sky-200 blur-3xl" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
          <Header />
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <RuleExplorer
              activeRule={activeRule}
              setActiveRule={setActiveRule}
            />

            <DecisionHelper scenario={scenario} setScenario={setScenario} />
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 sm:px-10 lg:px-16">
        <PriorityOrder />
      </section>
    </div>
  );
};

export default EstablishmentRules;
