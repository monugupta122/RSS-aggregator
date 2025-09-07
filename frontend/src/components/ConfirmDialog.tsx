import React from "react";
import { Modal, Button } from "antd";

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: React.ReactNode;
  confirmButtonText?: string;
  cancelButtonText?: string;
  variant?: "default" | "danger";
  confirmLoading?: boolean;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmButtonText = "Confirm",
  cancelButtonText = "Cancel",
  variant = "default",
  confirmLoading = false,
}) => {
  return (
    <Modal
      title={title}
      open={isOpen}
      onCancel={onClose}
      footer={[
        <Button key="cancel" onClick={onClose}>
          {cancelButtonText}
        </Button>,
        <Button
          key="confirm"
          type={variant === "danger" ? "primary" : "default"}
          danger={variant === "danger"}
          loading={confirmLoading}
          onClick={onConfirm}
        >
          {confirmButtonText}
        </Button>,
      ]}
    >
      {message}
    </Modal>
  );
};

export default ConfirmDialog;
