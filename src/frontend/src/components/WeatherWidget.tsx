import { Cloud, Droplets, RefreshCw, Thermometer } from "lucide-react";
import { useWeatherData } from "../hooks/useBackend";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

interface WeatherWidgetProps {
  gardenId: string;
}

export function WeatherWidget({ gardenId }: WeatherWidgetProps) {
  const {
    data: weather,
    isLoading,
    refetch,
    isFetching,
  } = useWeatherData(gardenId);

  if (isLoading) {
    return (
      <Card className="shadow-subtle">
        <CardHeader className="pb-3">
          <Skeleton className="h-5 w-24" />
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (!weather) {
    return (
      <Card className="shadow-subtle">
        <CardContent className="py-6 text-center text-muted-foreground text-sm">
          No weather data available.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-subtle" data-ocid="weather.card">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-semibold flex items-center gap-1.5">
          <Cloud className="h-4 w-4 text-primary" />
          Weather
        </CardTitle>
        <div className="flex items-center gap-2">
          {weather.willRain && (
            <Badge
              variant="secondary"
              className="text-[10px] px-1.5 py-0 gap-1 bg-secondary/50"
            >
              <Droplets className="h-2.5 w-2.5" />
              Rain today
            </Badge>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-muted-foreground hover:text-foreground"
            onClick={() => void refetch()}
            disabled={isFetching}
            aria-label="Refresh weather"
            data-ocid="weather.refresh_button"
          >
            <RefreshCw
              className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`}
            />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-0">
        {/* Current conditions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl">⛅</span>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold font-display">
                  {weather.temperatureCelsius}°
                </span>
                <span className="text-xs text-muted-foreground">C</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Thermometer className="h-3 w-3" />
                <span>Feels like {weather.temperatureCelsius - 1}°</span>
              </div>
            </div>
          </div>
          <div className="text-right space-y-1">
            <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              <Droplets className="h-3 w-3 text-primary" />
              <span>{weather.humidity}% humidity</span>
            </div>
            <div className="text-xs text-muted-foreground">
              {weather.precipitationMm > 0
                ? `${weather.precipitationMm}mm today`
                : "No rain today"}
            </div>
          </div>
        </div>

        {/* 4-day forecast */}
        <div className="grid grid-cols-4 gap-1 pt-1 border-t border-border/60">
          {weather.forecast.map((day) => (
            <div
              key={day.date}
              className="flex flex-col items-center gap-0.5 py-1.5 rounded-md"
            >
              <span className="text-[10px] font-medium text-muted-foreground">
                {day.date}
              </span>
              <span className="text-base leading-none">{day.icon}</span>
              <span className="text-[11px] font-semibold">{day.high}°</span>
              <span className="text-[10px] text-muted-foreground">
                {day.low}°
              </span>
              {day.precipitationMm > 0 && (
                <span className="text-[9px] text-primary/70">
                  {day.precipitationMm}mm
                </span>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
