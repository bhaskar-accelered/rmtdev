import { createContext } from "react";
import { JobItemExpanded } from "../lib/types";
import { useJobItems, useLocalStorage } from "../lib/hooks";

type BookmarksContextProviderProps = {
  children: React.ReactNode;
};
type TBookmarksContext = {
  bookMarkedIds: number[];
  handleToggleBookmark: (id: number) => void;
  isLoading: boolean;
  bookmarkedJobItems: JobItemExpanded[];
};

export const BookmarksContext = createContext<TBookmarksContext | null>(null);

export default function BookmarksContextProvider({
  children,
}: BookmarksContextProviderProps) {
  const [bookMarkedIds, setBookMarkedIds] = useLocalStorage<number[]>(
    "bookMarkedIds",
    []
  );
  const { isLoading, jobItems: bookmarkedJobItems } =
    useJobItems(bookMarkedIds);

  const handleToggleBookmark = (id: number) => {
    if (bookMarkedIds.includes(id)) {
      setBookMarkedIds((prev) => prev.filter((item) => item != id));
    } else {
      setBookMarkedIds((prev) => [...prev, id]);
    }
  };

  return (
    <BookmarksContext.Provider
      value={{
        bookMarkedIds,
        handleToggleBookmark,
        isLoading,
        bookmarkedJobItems,
      }}
    >
      {children}
    </BookmarksContext.Provider>
  );
}
