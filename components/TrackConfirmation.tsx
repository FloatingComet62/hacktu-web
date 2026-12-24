"use client";

import * as AlertDialog from "@radix-ui/react-alert-dialog";
import type { ReactElement } from "react";

export default function TrackConfirmation({ trackName, trigger, onConfirm }: {
  trackName: string;
  trigger: ReactElement;
  onConfirm: () => void;
}) {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>{trigger}</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="track-confirmation-overlay" />
        <AlertDialog.Content className="track-confirmation track-panel">
          <AlertDialog.Title>Lock in your track?</AlertDialog.Title>
          <AlertDialog.Description>
            Your team will compete in <strong>{trackName}</strong>. You cannot change the track after confirming.
          </AlertDialog.Description>
          <div className="track-confirmation-actions">
            <AlertDialog.Cancel className="arcade-button arcade-button--secondary">Cancel</AlertDialog.Cancel>
            <AlertDialog.Action className="arcade-button" onClick={onConfirm}>Lock in track</AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
