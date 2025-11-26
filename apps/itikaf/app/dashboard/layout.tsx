import { ParticipantProvider } from "@/contexts/participants-context";

export default function DashboardLayout({
        children,
    }: {
        children: React.ReactNode;
    }) {

        return (
            <div className="container">
            <ParticipantProvider>
                {children}
            </ParticipantProvider>
            </div>
    );
}