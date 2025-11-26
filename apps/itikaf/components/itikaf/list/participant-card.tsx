import type { Participant } from "@/types/participant"

interface ParticipantCardProps {
  participant: Participant
}

export function ParticipantCard({ participant }: ParticipantCardProps) {
  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow">
      <h3 className="font-medium text-lg">{participant.nama}</h3>
      <div className="mt-2 space-y-1 text-sm">
        <p className="text-gray-600">
          <span className="font-medium">Jenis Kelamin:</span> {participant["jenis-kelamin"]}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Tanggal Lahir:</span> {participant["tanggal-lahir"]}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">No. HP:</span> {participant["no-hp_pribadi"]}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Keikutsertaan:</span> {participant.bersama}
        </p>

        {participant.bersama === "Bersama Keluarga" && participant.keluarga && participant.keluarga.length > 0 && (
          <div className="mt-2">
            <p className="font-medium">Anggota Keluarga:</p>
            <ul className="list-disc list-inside pl-2">
              {participant.keluarga.map((member, index) => (
                <li key={index}>
                  {member.nama} ({member.keterangan})
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

