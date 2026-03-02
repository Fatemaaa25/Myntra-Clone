import { useEffect } from "react";
import { GiConsoleController } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
import { itemsActions } from "../store";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);

  const dispatch = useDispatch();
  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();
    const signal = GiConsoleController.signal;
    dispatch(fetchStatusActions.MarkFetchingStarted());
    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(fetchStatusActions.MarkFetchDone());

        dispatch(fetchStatusActions.MarkFetchingFinished());
        dispatch(itemsActions.addInitialItems(items));
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus]);
  return;
};

export default FetchItems;
