import { DialogBase } from "@/shared/components/ui";
import AgenciesForm from "./AgenciesForm";
import { TAgency } from "../../agencies.types";

export type EditAgencyFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (data: TAgency) => void;
  agency: TAgency;
};

export default function EditAgencyForm({ isOpen, onClose, onUpdate, agency }: EditAgencyFormProps) {
  const handleSubmit = (data: TAgency) => {
    onUpdate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Editar Agencia</h2>
        <AgenciesForm onSubmit={handleSubmit} initialData={agency} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

