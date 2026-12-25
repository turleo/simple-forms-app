import { createStore } from "solid-js/store";
import serverLogAction from "@/utils/logAction";

export type CurrentPageState = {
  formId?: string;
  pageId?: string;
  userId?: string;
  userFingerprint?: string;
};

const [currentPage, _setCurrentPage] = createStore({
  formId: undefined,
  pageId: undefined,
  userId: undefined,
  userFingerprint: undefined,
} as CurrentPageState);

function setCurrentPage(data: CurrentPageState) {
  console.log(data);
  serverLogAction({
    data: {
      currentPage: data,
      id: `${data.pageId}-page`,
      value: "LOADED",
    },
  });
  _setCurrentPage(data);
}

export { currentPage, setCurrentPage };
