import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { isOpenRouterConfigured, OPENROUTER_FREE_MODEL } from "@/lib/openrouter/config";

export const metadata = { title: "OpenRouter" };

export default function OpenRouterPage() {
  const configured = isOpenRouterConfigured();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">OpenRouter</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Flashcard generation uses OpenRouter with the free models router.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>API key</CardTitle>
          <CardDescription>
            Set <code className="text-xs">OPENROUTER_API_KEY</code> in your environment (for example{" "}
            <code className="text-xs">.env.local</code>). Keys are not stored in the database.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            Status:{" "}
            <span className={configured ? "text-foreground" : "text-destructive"}>
              {configured ? "Configured" : "Missing OPENROUTER_API_KEY"}
            </span>
          </p>
          {!configured ? (
            <p className="text-muted-foreground">
              Create a key at openrouter.ai, add it to env, then restart the app.
            </p>
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Model</CardTitle>
          <CardDescription>
            Generation always uses <code className="text-xs">{OPENROUTER_FREE_MODEL}</code>, which
            selects any available free model for the request (including structured JSON when needed).
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Free models have rate limits on OpenRouter. If generation fails with a rate-limit error, wait
          and try again.
        </CardContent>
      </Card>
    </div>
  );
}
