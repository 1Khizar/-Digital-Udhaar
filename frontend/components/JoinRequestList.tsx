"use client";

export type JoinRequestItem = {
  id: string;
  customer_name?: string | null;
  full_name?: string | null;
  phone?: string | null;
};

type Props = {
  requests: JoinRequestItem[];
  busyId?: string;
  onApprove: (requestId: string) => void;
  onReject: (requestId: string) => void;
};

export default function JoinRequestList({ requests, busyId = "", onApprove, onReject }: Props) {
  if (requests.length === 0) {
    return <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">There are no pending join requests.</p>;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {requests.map((request) => (
        <div key={request.id} className="flex flex-col gap-3 border-b border-slate-100 p-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-slate-900">{request.customer_name || request.full_name || "Customer"}</p>
            <p className="text-sm text-slate-500">{request.phone || "Phone number not provided"}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" disabled={busyId === request.id} onClick={() => onApprove(request.id)} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">Approve</button>
            <button type="button" disabled={busyId === request.id} onClick={() => onReject(request.id)} className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50">Reject</button>
          </div>
        </div>
      ))}
    </div>
  );
}
