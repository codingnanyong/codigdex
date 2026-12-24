import { useId } from "react";
import {
  PROVIDER_LABELS,
  type SocialProvider,
} from "@codigdex/game-account/cloud/identity";
import { ProviderIcon } from "./ProviderIcon";

interface Props {
  provider: SocialProvider;
  actionLabel: string;
  disabled: boolean;
  linked?: boolean;
  status?: string;
  onClick(): void;
}

export function ProviderButton({
  provider, actionLabel, disabled, linked, status, onClick,
}: Props) {
  const statusId = useId();
  return <div className="provider-choice">
    <button type="button" className={`provider-button provider-button--${provider}`}
      aria-label={actionLabel} title={actionLabel} disabled={disabled}
      aria-describedby={status ? statusId : undefined} onClick={onClick}>
      <ProviderIcon provider={provider} />
      {linked ? <span className="provider-linked-badge" aria-hidden="true">✓</span> : null}
    </button>
    <span className="provider-choice-name">{PROVIDER_LABELS[provider]}</span>
    {status ? <span id={statusId} className="provider-choice-status">{status}</span> : null}
  </div>;
}
