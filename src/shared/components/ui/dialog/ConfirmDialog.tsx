"use client";

import React from "react";
import DialogBase from "./DialogBase";
import { Button } from "../";

export type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onClose: () => void;
};

export default function ConfirmDialog({
  open,
  title = "Confirmar acción",
  description,
  confirmText = "Confirmar",
  cancelText = "Cancelar",
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  return (
    <DialogBase open={open} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white">{title}</h2>
        {description && <p className="text-white/70 text-sm">{description}</p>}
        <div className="flex gap-2 justify-end mt-5">
          <Button type="button" onClick={onClose} variant="nav">
            {cancelText}
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </DialogBase>
  );
}


