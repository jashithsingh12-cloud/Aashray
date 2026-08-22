export interface TownDisasterCheck {
  town: string;
  temperature: string;
  rainfallMM: number;
  windSpeedKmph: number;
  condition: string;
  disasterTriggered: boolean;
  disasterType: string;
}

export async function checkRealTownDisaster(cityName: string): Promise<TownDisasterCheck | null> {
  try {
    const response = await fetch(`https://wttr.in/${encodeURIComponent(cityName)}?format=j1`);
    if (!response.ok) throw new Error("Failed to fetch live weather data");
    
    const data = await response.json();
    const current = data.current_condition[0];
    
    const rainfallMM = parseFloat(current.precipMM || "0");
    const windSpeedKmph = parseFloat(current.windspeedKmph || "0");
    const temperature = current.temp_C || "--";
    const condition = current.weatherDesc?.[0]?.value || "Unknown";

    const isFlood = rainfallMM > 15;
    const isStorm = windSpeedKmph > 50;

    return {
      town: cityName,
      temperature,
      rainfallMM,
      windSpeedKmph,
      condition,
      disasterTriggered: isFlood || isStorm,
      disasterType: isFlood ? "Flash Flood / Heavy Rain" : isStorm ? "Severe Cyclone / Windstorm" : "Normal Conditions",
    };
  } catch (error) {
    console.error("Satellite feed error:", error);
    return null;
  }
}