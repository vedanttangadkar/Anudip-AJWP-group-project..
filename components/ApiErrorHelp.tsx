import { AlertCircle, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface ApiErrorHelpProps {
  error: string;
}

export default function ApiErrorHelp({ error }: ApiErrorHelpProps) {
  const isNetworkError = error?.includes("Cannot connect") || error?.includes("Failed to fetch");
  const isValidationError = error?.includes("validation") || error?.includes("required");

  return (
    <div className="space-y-4">
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>

      {isNetworkError && (
        <Alert className="border-amber-200 bg-amber-50">
          <AlertTriangle className="h-4 w-4 text-amber-600" />
          <AlertTitle className="text-amber-900">Backend Server Not Running</AlertTitle>
          <AlertDescription className="text-amber-800 space-y-2">
            <p>To fix this issue:</p>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Make sure the Spring Boot backend is running</li>
              <li>Check that it's running on: <code className="bg-white px-2 py-1 rounded text-sm">http://localhost:8080</code></li>
              <li>Verify <code className="bg-white px-2 py-1 rounded text-sm">.env.local</code> exists with correct API URL</li>
              <li>Refresh this page after starting the backend</li>
            </ol>
            <p className="text-sm mt-3">
              See <code className="bg-white px-2 py-1 rounded text-sm">BACKEND_SETUP.md</code> for detailed instructions
            </p>
          </AlertDescription>
        </Alert>
      )}

      {isValidationError && (
        <Alert className="border-blue-200 bg-blue-50">
          <AlertTriangle className="h-4 w-4 text-blue-600" />
          <AlertTitle className="text-blue-900">Validation Error</AlertTitle>
          <AlertDescription className="text-blue-800">
            Please check that all required fields are filled correctly and try again.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
