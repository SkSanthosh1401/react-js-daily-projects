const PLAN_STORAGE_KEY = "city-weekend-plan";

export function loadPlan() {
  try {
    const savedPlan = localStorage.getItem(PLAN_STORAGE_KEY);

    if (!savedPlan) {
      return [];
    }

    const parsedPlan = JSON.parse(savedPlan);

    return Array.isArray(parsedPlan) ? parsedPlan : [];
  } catch (error) {
    console.error("Could not load the saved plan:", error);
    return [];
  }
}

export function savePlan(plan) {
  try {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
  } catch (error) {
    console.error("Could not save the plan:", error);
  }
}
