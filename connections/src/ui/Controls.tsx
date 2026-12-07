import "./Controls.css";

export interface ControlsProps {
  canShuffle: boolean;
  onShuffle?: () => void;

  canDeselectAll: boolean;
  onDeselectAll?: () => void;

  canSubmit: boolean;
  onSubmit?: () => void;
}

export const Controls = ({
  canShuffle,
  onShuffle,
  canDeselectAll,
  onDeselectAll,
  canSubmit,
  onSubmit,
}: ControlsProps) => {
  return (
    <div id="controls">
      <button disabled={!canShuffle} onClick={onShuffle}>
        Shuffle
      </button>
      <button disabled={!canDeselectAll} onClick={onDeselectAll}>
        Deselect All
      </button>
      <button disabled={!canSubmit} onClick={onSubmit}>
        Submit
      </button>
    </div>
  );
};
