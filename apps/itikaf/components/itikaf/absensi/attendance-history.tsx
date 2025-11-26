import { Badge } from "@repo/ui/components/ui/badge";

interface AttendanceRecord {
  isPresent: boolean;
  date: string;
  name: string;
}

interface AttendanceHistoryProps {
  records: AttendanceRecord[];
}

const AttendanceHistory = ({ records }: AttendanceHistoryProps) => {
  if (records.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        <p>No attendance records found.</p>
        <p className="mt-2 text-sm">Mark your attendance to see your history here.</p>
      </div>
    );
  }

  // Group records by date
  const groupedRecords: Record<string, AttendanceRecord[]> = {};
  
  records.forEach(record => {
    if (!groupedRecords[record.date]) {
      groupedRecords[record.date] = [];
    }
    groupedRecords[record.date].push(record);
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {Object.entries(groupedRecords)
        .sort(([dateA], [dateB]) => new Date(dateB).getTime() - new Date(dateA).getTime())
        .map(([date, dayRecords]) => (
          <div key={date} className="border rounded-md overflow-hidden">
            <div className="bg-gray-50 px-4 py-2 border-b">
              <h3 className="text-sm font-medium">{formatDate(date)}</h3>
            </div>
            <ul className="divide-y">
              {dayRecords.map((record, index) => (
                <li key={index} className="px-4 py-3 flex justify-between items-center">
                  <span className="text-sm">{record.name}</span>
                  <Badge variant={record.isPresent ? "default" : "destructive"}>
                    {record.isPresent ? "Present" : "Absent"}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </div>
  );
};

export default AttendanceHistory;
