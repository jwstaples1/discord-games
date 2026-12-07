import "./Mistakes.css";

export interface MistakesProps {
  remaining: number;
}

export const Mistakes = ({ remaining }: MistakesProps) => {
  return (
    <div id="mistakesContainer">
      <div id="mistakes">Mistakes Remaining:</div>
      <MistakeCounter remaining={remaining} />
    </div>
  );
};

const MistakeCounter = ({ remaining }: { remaining: number }) => {
  // put together the number of circles for the mistake count
  let mistakeCountChildren: React.JSX.Element[] = [];
  for (let i = 0; i < 4; i++) {
    mistakeCountChildren.push(
      <div className={`mistakeCount ${i >= remaining ? "used" : ""}`} />,
    );
  }

  return <div id="mistakeCountContainer">{mistakeCountChildren}</div>;
};
