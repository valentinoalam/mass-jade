import { IdCardScanner } from "@/components/id-card-scanner";

export default function ScanCardPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-6 md:p-24 bg-gray-50">
      <div className="w-full max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight">ID Card Scanner</h1>
          <p className="text-gray-500 mt-2">
            Upload an ID card image to extract information using OCR
          </p>
        </div>
        <IdCardScanner />
      </div>
    </main>
  );
}
