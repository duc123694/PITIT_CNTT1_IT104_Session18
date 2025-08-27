import React, { type RefObject } from "react";

interface TodoInputProps {
  input: string;
  setInput: (val: string) => void;
  inputRef: RefObject<HTMLInputElement>;
  error: string;
  editingId: number | null;
  onSubmit: () => void;
}

export default function TodoInput({
  input,
  setInput,
  inputRef,
  error,
  editingId,
  onSubmit,
}: TodoInputProps) {
  return (
    <>
      <div className="d-flex mb-1">
        <input
          ref={inputRef}
          type="text"
          className="form-control me-2"
          placeholder="Nhập công việc..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="btn btn-primary" onClick={onSubmit}>
          {editingId ? "Cập nhật" : "Thêm"}
        </button>
      </div>
      {error && <p className="text-danger error-text mb-3 fs-6">{error}</p>}
    </>
  );
}