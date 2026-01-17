export function calculateRisk(data) {
  let score = 0;
  if (data.attendance < 75) score += 2;
  if (data.cgpa < 6) score += 2;
  if (data.stress > 7) score += 2;
  if (data.sleep < 6) score += 1;
  if (!data.assignment) score += 1;

  if (score >= 6) return "High";
  if (score >= 3) return "Medium";
  return "Low";
}

export function generateGenAIText(data) {
  let text = "AI Analysis: ";

  if (data.attendance < 75) text += "Low attendance. ";
  if (data.cgpa < 6) text += "Academic challenges. ";
  if (data.stress > 7) text += "High stress levels. ";
  if (data.sleep < 6) text += "Poor sleep routine. ";

  text += "We recommend mentoring and counseling support.";
  return text;
}
