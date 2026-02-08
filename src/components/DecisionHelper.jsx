import { useMemo } from "react";
import Toggle from "./Toggle";
import { DECISIONS } from "../constants";
const DecisionHelper = ({ scenario, setScenario }) => {
  const primaryGuidance = useMemo(() => {
    if (scenario.isMerger) return DECISIONS.merger;
    if (scenario.hasEstAndOpen) return DECISIONS.establishmentOverOpening;
    if (
      scenario.isSchool &&
      scenario.offersHighSchool &&
      scenario.hasHighSchoolDate
    ) {
      return DECISIONS.highSchoolStart;
    }
    if (
      scenario.isSchool &&
      scenario.offersHighSchool &&
      !scenario.hasHighSchoolDate
    ) {
      return DECISIONS.fallbackSchoolEst;
    }
    return DECISIONS.establishmentOverOpening;
  }, [scenario]);

  const reminders = useMemo(() => {
    const items = [];
    if (scenario.movedLocation) items.push(DECISIONS.locationChange);
    if (scenario.statusChanged) items.push(DECISIONS.statusChange);
    return items;
  }, [scenario]);
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg backdrop-blur">
      <h2 className="text-lg font-semibold">Decision Helper</h2>
      <p className="mt-2 text-sm text-slate-600">
        Flip the toggles to match a real case. The top rule that applies first
        will appear below.
      </p>
      <div className="mt-5 flex flex-col gap-3">
        <Toggle
          label="This is a school"
          value={scenario.isSchool}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              isSchool: value,
              offersHighSchool: value ? prev.offersHighSchool : false,
            }))
          }
        />
        <Toggle
          label="School offers high school (10+2)"
          value={scenario.offersHighSchool}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              offersHighSchool: value,
              hasHighSchoolDate: value ? prev.hasHighSchoolDate : false,
            }))
          }
        />
        <Toggle
          label="High school start year is known"
          value={scenario.hasHighSchoolDate}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              hasHighSchoolDate: value,
            }))
          }
        />
        <Toggle
          label="Both establishment and opening dates exist"
          value={scenario.hasEstAndOpen}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              hasEstAndOpen: value,
            }))
          }
        />
        <Toggle
          label="School created by merger"
          value={scenario.isMerger}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              isMerger: value,
            }))
          }
        />
        <Toggle
          label="Location has changed"
          value={scenario.movedLocation}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              movedLocation: value,
            }))
          }
        />
        <Toggle
          label="Status changed to govt/govt-aided/autonomous"
          value={scenario.statusChanged}
          onChange={(value) =>
            setScenario((prev) => ({
              ...prev,
              statusChanged: value,
            }))
          }
        />
      </div>

      <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Primary Rule
        </p>
        <h3 className="mt-2 text-base font-semibold text-emerald-900">
          {primaryGuidance.title}
        </h3>
        <p className="mt-2 text-sm text-emerald-800">{primaryGuidance.win}</p>
      </div>

      {reminders.length > 0 && (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Also Remember
          </p>
          <div className="mt-2 space-y-2">
            {reminders.map((item) => (
              <div key={item.title} className="text-sm text-slate-700">
                <span className="font-semibold">{item.title}:</span> {item.win}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DecisionHelper;
