"use client";

import { useTransition } from "react";
import { updateUserRoleAction, updateUserStatusAction } from "./actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { UserRole, UserStatus } from "@/lib/db/schema";

export type UserRow = {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
};

export function UsersTable({ users }: { users: UserRow[] }) {
  const [pending, startTransition] = useTransition();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">{user.email}</TableCell>
            <TableCell>
              <select
                className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                defaultValue={user.role}
                disabled={pending}
                onChange={(event) => {
                  startTransition(async () => {
                    await updateUserRoleAction(user.id, event.target.value as UserRole);
                  });
                }}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </TableCell>
            <TableCell>
              <Badge variant={user.status === "active" ? "default" : user.status === "disabled" ? "destructive" : "secondary"}>
                {user.status}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex flex-wrap gap-2">
                {user.status !== "disabled" ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={pending}
                    onClick={() => {
                      startTransition(async () => {
                        await updateUserStatusAction(user.id, "disabled");
                      });
                    }}
                  >
                    Disable
                  </Button>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={pending}
                    onClick={() => {
                      startTransition(async () => {
                        await updateUserStatusAction(user.id, "active");
                      });
                    }}
                  >
                    Enable
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
