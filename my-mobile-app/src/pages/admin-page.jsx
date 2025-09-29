import { useAdmin } from "../hooks/use-admin";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Loader2 } from "lucide-react";

export default function AdminPage() {
  const { pendingStaff, isLoading, approveStaff } = useAdmin();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin h-6 w-6 text-primary" />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-6">
      <h1 className="text-2xl font-bold text-primary">Admin Dashboard</h1>

      <Card className="shadow-md rounded-2xl border border-gray-200">
        <CardHeader>
          <CardTitle>Pending Staff Approvals</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingStaff.length === 0 ? (
            <p className="text-gray-500">No pending staff at the moment 🎉</p>
          ) : (
            <div className="grid gap-4">
              {pendingStaff.map((staff) => (
                <div
                  key={staff.id}
                  className="flex justify-between items-center border rounded-xl p-4"
                >
                  <div>
                    <p className="font-semibold">{staff.fullName}</p>
                    <p className="text-sm text-gray-500">{staff.email}</p>
                    <p className="text-xs text-gray-400">
                      Joined: {new Date(staff.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Button
                    onClick={() => approveStaff(staff.id)}
                    className="bg-green-500 hover:bg-green-600"
                  >
                    Approve
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
