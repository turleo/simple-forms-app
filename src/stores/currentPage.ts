import { createStore } from "solid-js/store";
import serverLogAction from "@/utils/logAction";

export type CurrentPageState = {
  formId?: string;
  userId?: string;
  userFingerprint?: string;
};

const [currentPage, _setCurrentPage] = createStore({
  formId: undefined,
  userId: undefined,
  userFingerprint: undefined,
} as CurrentPageState);

function setCurrentPage(data: CurrentPageState) {
  console.log(data);
  serverLogAction({
    data: {
      currentPage: data,
      id: -1,
      value: "LOADED",
    },
  });
  _setCurrentPage(data);
}

export { currentPage, setCurrentPage };
