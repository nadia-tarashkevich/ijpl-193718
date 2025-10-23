import { createStore } from 'vuex'

const store = createStore({
  state() {
    return {
      pageContentId: null,
    }
  },
  mutations: {
    // Mutation name: 'activePageContentId'
    // This updates the 'pageContentId' in the store's state
    activePageContentId(state, pageContentId) {
      state.pageContentId = pageContentId
    },
  },
  getters: {
    currentPageContentId: (state) => state.pageContentId,
  },
})

export default store
