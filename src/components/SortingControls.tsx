import { useJobItemsContext } from "../lib/hooks";
import { SortBy } from "../lib/types";

export default function SortingControls() {
  const { sortBy, handleChangeSortBy: onClick } = useJobItemsContext();

  return (
    <section className="sorting">
      <i className="fa-solid fa-arrow-down-short-wide"></i>
      <SortingButton
        sortOption="relevant"
        onClick={() => onClick("relevant")}
        isActive={sortBy === "relevant"}
      />
      <SortingButton
        sortOption="recent"
        onClick={() => onClick("recent")}
        isActive={sortBy === "recent"}
      />
    </section>
  );
}

type SortingButtonProps = {
  sortOption: SortBy;
  onClick: () => void;
  isActive: boolean;
};

function SortingButton({ sortOption, onClick, isActive }: SortingButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`sorting__button sorting__button--${sortOption} ${
        isActive && "sorting__button--active"
      }`}
    >
      {sortOption}
    </button>
  );
}
