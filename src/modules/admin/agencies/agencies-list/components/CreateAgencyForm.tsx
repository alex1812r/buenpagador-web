import { DialogBase } from "@/shared/components/ui";
import AgenciesForm from "./AgenciesForm";
import { TAgency } from "../../agencies.types";

export type CreateAgencyFormProps = {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (data: TAgency) => void;
};

export default function CreateAgencyForm({ isOpen, onClose, onCreate }: CreateAgencyFormProps) {
  const handleSubmit = (data: TAgency) => {
    onCreate(data);
    onClose();
  };

  return (
    <DialogBase open={isOpen} onClose={onClose}>
      <div className="glass-strong rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Crear Agencia</h2>
        <AgenciesForm onSubmit={handleSubmit} onCancel={onClose} />
      </div>
    </DialogBase>
  );
}

