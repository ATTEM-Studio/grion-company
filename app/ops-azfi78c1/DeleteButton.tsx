"use client";

import { useState } from "react";
import { deleteApplication } from "./actions";

// 실수로 지우지 않도록 두 번 눌러야 삭제됩니다. 삭제하면 되돌릴 수 없습니다.
export function DeleteButton({ id, label }: { id: string; label: string }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded-lg border border-red-300 px-3 py-2 text-sm font-bold text-red-600"
      >
        삭제
      </button>
    );
  }
  return (
    <form action={deleteApplication} className="flex flex-wrap items-center gap-2 rounded-lg bg-red-50 px-3 py-2">
      <input type="hidden" name="id" value={id} />
      <span className="text-[13px] font-semibold text-red-700">‘{label}’ 신청을 삭제할까요? 되돌릴 수 없습니다.</span>
      <button className="rounded-lg bg-red-600 px-3 py-1.5 text-sm font-bold text-white">삭제 확인</button>
      <button type="button" onClick={() => setConfirming(false)} className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm">
        취소
      </button>
    </form>
  );
}
