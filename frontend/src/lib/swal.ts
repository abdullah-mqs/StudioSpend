import Swal from "sweetalert2";

export const swal = Swal.mixin({
  background: "#18181d",
  color: "#e8eaf2",
  confirmButtonColor: "#3b82f6",
  cancelButtonColor: "#2c2c35",
  customClass: {
    popup: "border border-outline-variant rounded-md font-sans",
    title: "font-sans text-body-md text-on-surface font-medium",
    htmlContainer: "font-sans text-body-sm text-on-surface-variant",
    confirmButton: "font-sans text-label-lg rounded px-4 py-2",
    cancelButton: "font-sans text-label-lg rounded px-4 py-2",
  },
});
