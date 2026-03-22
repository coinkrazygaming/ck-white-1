import { useState } from "react";
import { Clock, LogOut, MessageSquare, Ban, AlertCircle } from "lucide-react";

const STAFF_MEMBERS = [
  {
    id: 1,
    name: "Staff Member 1",
    role: "Chat Moderator",
    clockedIn: true,
    clockInTime: "08:00 AM",
    hoursWorked: 3.5,
  },
  {
    id: 2,
    name: "Staff Member 2",
    role: "Support Agent",
    clockedIn: false,
    clockInTime: "09:00 AM",
    hoursWorked: 8.0,
  },
];

const MODERATION_QUEUE = [
  {
    id: 1,
    user: "Player123",
    message: "This is inappropriate content...",
    reason: "Offensive Language",
    timestamp: "2 minutes ago",
  },
  {
    id: 2,
    user: "Player456",
    message: "Spam message repeated multiple times",
    reason: "Spam",
    timestamp: "5 minutes ago",
  },
];

export default function StaffPanel() {
  const [staffMember] = useState(STAFF_MEMBERS[0]); // Current logged-in staff
  const [isClockedIn, setIsClockedIn] = useState(staffMember.clockedIn);
  const [activeTab, setActiveTab] = useState<"timeclock" | "chat" | "reports">(
    "timeclock"
  );

  const handleClockInOut = () => {
    setIsClockedIn(!isClockedIn);
    alert(isClockedIn ? "Clocked out successfully" : "Clocked in successfully");
  };

  return (
    <div className="w-full min-h-screen bg-muted/30">
      {/* Header */}
      <div className="border-b border-border bg-card sticky top-[73px] z-40 py-6">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold">Staff Panel</h1>
              <p className="text-sm text-muted-foreground">
                Welcome, {staffMember.name}
              </p>
            </div>

            <button
              onClick={handleClockInOut}
              className={`px-6 py-3 rounded-lg font-bold transition-colors flex items-center gap-2 ${
                isClockedIn
                  ? "bg-destructive text-white hover:bg-destructive/90"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              {isClockedIn ? (
                <>
                  <LogOut className="w-5 h-5" />
                  Clock Out
                </>
              ) : (
                <>
                  <Clock className="w-5 h-5" />
                  Clock In
                </>
              )}
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 border-t border-border pt-4">
            {[
              { id: "timeclock", label: "Timeclock" },
              { id: "chat", label: "Chat Moderation" },
              { id: "reports", label: "Reports" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Timeclock Tab */}
        {activeTab === "timeclock" && (
          <div className="space-y-8">
            {/* Current Status */}
            <div className="p-6 rounded-lg border-2 border-primary bg-primary/5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Current Status</h2>
                <Clock className="w-8 h-8 text-primary" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Clock In Time</p>
                  <p className="text-2xl font-black">{staffMember.clockInTime}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Hours Worked</p>
                  <p className="text-2xl font-black">
                    {staffMember.hoursWorked.toFixed(1)}h
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Status</p>
                  <p
                    className={`text-2xl font-black ${
                      isClockedIn
                        ? "text-green-600 dark:text-green-400"
                        : "text-muted-foreground"
                    }`}
                  >
                    {isClockedIn ? "Online" : "Offline"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Break Time</p>
                  <p className="text-2xl font-black">15 min</p>
                </div>
              </div>
            </div>

            {/* Timelog */}
            <div>
              <h2 className="text-2xl font-bold mb-4">Today's Timelog</h2>
              <div className="rounded-lg border border-border overflow-hidden">
                <table className="w-full">
                  <thead className="bg-muted border-b border-border">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-bold">Time</th>
                      <th className="px-6 py-3 text-left text-sm font-bold">Event</th>
                      <th className="px-6 py-3 text-left text-sm font-bold">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border hover:bg-muted transition-colors">
                      <td className="px-6 py-3 text-sm font-semibold">08:00 AM</td>
                      <td className="px-6 py-3 text-sm">Clocked In</td>
                      <td className="px-6 py-3 text-sm text-muted-foreground">
                        Ongoing
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted transition-colors">
                      <td className="px-6 py-3 text-sm font-semibold">09:30 AM</td>
                      <td className="px-6 py-3 text-sm">Break Started</td>
                      <td className="px-6 py-3 text-sm text-muted-foreground">
                        15 min
                      </td>
                    </tr>
                    <tr className="border-b border-border hover:bg-muted transition-colors">
                      <td className="px-6 py-3 text-sm font-semibold">09:45 AM</td>
                      <td className="px-6 py-3 text-sm">Break Ended</td>
                      <td className="px-6 py-3 text-sm text-muted-foreground">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Chat Moderation Tab */}
        {activeTab === "chat" && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-amber-100 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              <p className="text-sm font-semibold">
                {MODERATION_QUEUE.length} messages pending review
              </p>
            </div>

            <div className="space-y-4">
              {MODERATION_QUEUE.map((item) => (
                <div
                  key={item.id}
                  className="p-6 rounded-lg border border-border bg-card hover:border-primary transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="font-bold text-lg">{item.user}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.timestamp}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs font-bold">
                      {item.reason}
                    </span>
                  </div>

                  <p className="mb-4 p-3 rounded-lg bg-muted text-sm">
                    "{item.message}"
                  </p>

                  <div className="flex gap-3">
                    <button className="flex-1 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors font-semibold text-sm">
                      <MessageSquare className="w-4 h-4 inline-block mr-2" />
                      Warn User
                    </button>
                    <button className="flex-1 px-4 py-2 rounded-lg bg-destructive/10 hover:bg-destructive/20 text-destructive transition-colors font-semibold text-sm">
                      <Ban className="w-4 h-4 inline-block mr-2" />
                      Ban User
                    </button>
                    <button className="flex-1 px-4 py-2 rounded-lg border border-green-500 hover:bg-green-500/10 text-green-600 dark:text-green-400 transition-colors font-semibold text-sm">
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {MODERATION_QUEUE.length === 0 && (
              <div className="text-center py-12">
                <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-bold mb-2">Queue Empty</p>
                <p className="text-muted-foreground">
                  All messages have been reviewed
                </p>
              </div>
            )}
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === "reports" && (
          <div className="text-center py-12">
            <p className="text-lg font-bold mb-2">Reports</p>
            <p className="text-muted-foreground">
              Reports section is coming soon. Continue prompting to customize this
              page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
