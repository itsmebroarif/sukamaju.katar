import { createStore } from 'vuex'

const STORAGE_KEY = 'sukamaju-forms-v1'

const emptyContact = () => ({
  name: '',
  phone: '',
  subject: '',
  message: ''
})

const emptyRegistrationData = () => ({
  nama: '',
  ttl: '',
  jk: '',
  noHP: '',
  alamat: '',
  pendidikan: '',
  pekerjaan: '',
  divisi: [],
  motivasi: '',
  statusPeran: '',
  namaPeran: '',
  namaRW: '',
  ketuaRW: '',
  jumlahAnggota: '',
  statusKatar: '',
  visiMisi: '',
  ideProgram: '',
  potensiLokal: '',
  targetMasyarakat: '',
  rencanaAksi: '',
  dukungan: ''
})

const emptyRegistration = () => ({
  type: null,
  step: 0,
  data: emptyRegistrationData()
})

const clone = (obj) => JSON.parse(JSON.stringify(obj))

function loadPersistedForms() {
  const fallback = { contact: emptyContact(), registration: emptyRegistration() }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw)
    return {
      contact: { ...emptyContact(), ...(parsed.contact || {}) },
      registration: {
        ...emptyRegistration(),
        ...(parsed.registration || {}),
        data: {
          ...emptyRegistrationData(),
          ...((parsed.registration && parsed.registration.data) || {})
        }
      }
    }
  } catch (e) {
    return fallback
  }
}

function persistForms(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ contact: state.contact, registration: state.registration })
    )
  } catch (e) {
    /* localStorage penuh / tidak tersedia */
  }
}

const forms = {
  namespaced: true,
  state: () => loadPersistedForms(),
  getters: {
    contact: (state) => state.contact,
    registration: (state) => state.registration,
    registrationData: (state) => state.registration.data,
    hasContactDraft: (state) =>
      Object.values(state.contact).some((v) => String(v || '').trim() !== ''),
    hasRegistrationDraft: (state, getters) => {
      if (state.registration.type) return true
      return Object.values(getters.registrationData).some((v) =>
        Array.isArray(v) ? v.length > 0 : String(v || '').trim() !== ''
      )
    }
  },
  mutations: {
    SET_CONTACT_FIELD(state, { key, value }) {
      state.contact[key] = value
    },
    RESET_CONTACT(state) {
      state.contact = emptyContact()
    },
    SET_REG_TYPE(state, type) {
      state.registration.type = type
      state.registration.step = 0
    },
    SET_REG_STEP(state, step) {
      state.registration.step = step
    },
    SET_REG_FIELD(state, { key, value }) {
      state.registration.data[key] = value
    },
    RESET_REGISTRATION(state) {
      state.registration = emptyRegistration()
    }
  },
  actions: {
    saveContactField({ commit }, payload) {
      commit('SET_CONTACT_FIELD', payload)
    },
    saveRegistrationField({ commit }, payload) {
      commit('SET_REG_FIELD', payload)
    }
  }
}

const store = createStore({
  modules: {
    forms
  }
})

/* Persist setiap perubahan pada modul forms ke localStorage */
store.subscribe((mutation, state) => {
  if (mutation.type.startsWith('forms/')) {
    persistForms(state.forms)
  }
})

export { STORAGE_KEY }
export default store
