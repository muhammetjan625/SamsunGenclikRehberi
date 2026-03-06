// utils/weather.ts
export const fetchSamsunWeather = async () => {
  try {
    // API Key gerektirmeyen Open-Meteo servisi
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=41.2867&longitude=36.33&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto"
    );
    const data = await res.json();
    
    if (data.current) {
      const code = data.current.weather_code;
      
      // Hava durumu kodlarını metne ve ikona çeviriyoruz
      const weatherMap: { [key: number]: { desc: string, icon: string } } = {
        0: { desc: "Gökyüzü Açık", icon: "sunny-outline" },
        1: { desc: "Genelde Açık", icon: "sunny-outline" },
        2: { desc: "Parçalı Bulutlu", icon: "partly-sunny-outline" },
        3: { desc: "Bulutlu", icon: "cloudy-outline" },
        45: { desc: "Sisli", icon: "cloud-outline" },
        48: { desc: "Sisli", icon: "cloud-outline" },
        51: { desc: "Hafif Çiseleme", icon: "rainy-outline" },
        61: { desc: "Hafif Yağmurlu", icon: "rainy-outline" },
        63: { desc: "Yağmurlu", icon: "rainy-outline" },
        71: { desc: "Kar Yağışlı", icon: "snow-outline" },
        95: { desc: "Fırtına", icon: "thunderstorm-outline" },
      };

      const condition = weatherMap[code] || { desc: "Samsun'da Hava", icon: "partly-sunny-outline" };

      return {
        temp: `${Math.round(data.current.temperature_2m)}°`,
        desc: condition.desc,
        icon: condition.icon
      };
    }
    return null;
  } catch (e) {
    console.error("Hava durumu çekilemedi:", e);
    return null;
  }
};