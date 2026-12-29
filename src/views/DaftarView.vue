<template>
  <div class="daftar-page">
    <section class="page-header">
      <div class="container">
        <span class="section-label" v-reveal>{{ t('daftar.pageLabel') }}</span>
        <h1 class="page-title" v-reveal>Daftar Jadi <span class="outline-title">Anggota</span></h1>
        <p class="page-subtitle" v-reveal>{{ t('daftar.pageSubtitle') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <!-- Type Selection -->
        <div v-if="!registrationType" class="bento type-selection">
          <button
            type="button"
            class="card card-hover type-card"
            v-reveal
            v-ripple
            @click="selectType('kelurahan')"
          >
            <div class="type-top">
              <div class="type-icon" style="background: rgba(218, 56, 43, 0.16); color: #ff7a6e;">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              </div>
              <span class="bento-num">PENDAFTARAN / 01</span>
            </div>
            <h3>{{ t('daftar.type1Title') }}</h3>
            <p>{{ t('daftar.type1Desc') }}</p>
            <div class="type-meta">
              <span>3 Langkah Pendaftaran</span>
              <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </div>
          </button>

          <button
            type="button"
            class="card card-hover type-card"
            v-reveal="1"
            v-ripple
            @click="selectType('rw')"
          >
            <div class="type-top">
              <div class="type-icon" style="background: rgba(38, 79, 143, 0.24); color: #78a6ea;">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <span class="bento-num">PENDAFTARAN / 02</span>
            </div>
            <h3>{{ t('daftar.type2Title') }}</h3>
            <p>{{ t('daftar.type2Desc') }}</p>
            <div class="type-meta">
              <span>4 Langkah Pendaftaran</span>
              <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
            </div>
          </button>
        </div>

        <!-- Wizard -->
        <div v-else class="wizard-wrapper">
          <!-- Progress Bar -->
          <div class="wizard-progress card" v-reveal>
            <div
              v-for="(step, i) in currentSteps"
              :key="i"
              class="progress-step"
              :class="{ active: currentStep >= i, current: currentStep === i }"
            >
              <div class="step-circle">
                <span v-if="currentStep > i">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                </span>
                <span v-else>{{ i + 1 }}</span>
              </div>
              <span class="step-label">{{ step.label }}</span>
            </div>
          </div>

          <div class="wizard-type-row">
            <div class="wizard-type-badge">
              <span class="chip" :class="registrationType === 'kelurahan' ? 'chip--red' : 'chip--blue'">
                {{ registrationType === 'kelurahan' ? 'Gabung ke Karang Taruna Kelurahan' : 'Membangun Katar di RW' }}
              </span>
              <span v-if="hasDraft" class="chip chip--acid draft-chip">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Draft tersimpan
              </span>
            </div>
            <button type="button" class="change-type-btn" @click="resetType">Ganti jenis</button>
          </div>

          <!-- Step Content -->
          <div class="wizard-content card">
            <!-- Step 1: Data Diri -->
            <div v-show="currentStep === 0" class="step-content">
              <div class="step-head">
                <span class="bento-num">LANGKAH 01</span>
                <h3>{{ t('daftar.dataDiri.title') }}</h3>
                <p>{{ t('daftar.dataDiri.desc') }}</p>
              </div>
              <div class="form-grid">
                <div class="field">
                  <label for="nama">{{ t('daftar.dataDiri.nama') }} <span class="req">*</span></label>
                  <input type="text" id="nama" :value="form.nama" @input="setField('nama', $event.target.value)" placeholder="Masukkan nama lengkap">
                </div>
                <div class="field">
                  <label for="ttl">{{ t('daftar.dataDiri.ttl') }} <span class="req">*</span></label>
                  <input type="text" id="ttl" :value="form.ttl" @input="setField('ttl', $event.target.value)" placeholder="Contoh: Bogor, 1 Januari 2000">
                </div>
                <div class="field">
                  <label for="jk">{{ t('daftar.dataDiri.jk') }} <span class="req">*</span></label>
                  <select id="jk" :value="form.jk" @change="setField('jk', $event.target.value)">
                    <option value="">Pilih</option>
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
                <div class="field">
                  <label for="noHP">{{ t('daftar.dataDiri.noHP') }} <span class="req">*</span></label>
                  <input type="tel" id="noHP" :value="form.noHP" @input="setField('noHP', $event.target.value)" placeholder="08xxxxxxxxxx">
                </div>
                <div class="field">
                  <label for="pendidikan">{{ t('daftar.dataDiri.pendidikan') }} <span class="req">*</span></label>
                  <select id="pendidikan" :value="form.pendidikan" @change="setField('pendidikan', $event.target.value)">
                    <option value="">Pilih</option>
                    <option value="SMA/SMK">SMA/SMK</option>
                    <option value="D3">D3</option>
                    <option value="S1">S1</option>
                    <option value="S2">S2</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <div class="field">
                  <label for="pekerjaan">{{ t('daftar.dataDiri.pekerjaan') }}</label>
                  <input type="text" id="pekerjaan" :value="form.pekerjaan" @input="setField('pekerjaan', $event.target.value)" placeholder="Contoh: Mahasiswa / Karyawan">
                </div>
                <div class="field full-width">
                  <label for="alamat">{{ t('daftar.dataDiri.alamat') }} <span class="req">*</span></label>
                  <textarea id="alamat" :value="form.alamat" @input="setField('alamat', $event.target.value)" rows="3" placeholder="Masukkan alamat lengkap"></textarea>
                </div>
              </div>
            </div>

            <!-- Step 2: Pilih Bidang (Kelurahan) -->
            <div v-if="registrationType === 'kelurahan'" v-show="currentStep === 1" class="step-content">
              <div class="step-head">
                <span class="bento-num">LANGKAH 02</span>
                <h3>{{ t('daftar.pilihBidang.title') }}</h3>
                <p>{{ t('daftar.pilihBidang.desc') }}</p>
              </div>
              <div class="form-grid">
                <div class="field full-width">
                  <label>{{ t('daftar.pilihBidang.bidang') }} <span class="req">*</span></label>
                  <div class="checkbox-grid">
                    <label v-for="divisi in bidangOptions" :key="divisi" class="checkbox-label" :class="{ checked: form.divisi.includes(divisi) }">
                      <input
                        type="checkbox"
                        :value="divisi"
                        :checked="form.divisi.includes(divisi)"
                        @change="toggleDivisi(divisi, $event.target.checked)"
                      >
                      <span class="checkbox-box">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                      <span>{{ divisi }}</span>
                    </label>
                  </div>
                </div>
                <div class="field full-width">
                  <label for="motivasi">{{ t('daftar.pilihBidang.motivasi') }} <span class="req">*</span></label>
                  <textarea id="motivasi" :value="form.motivasi" @input="setField('motivasi', $event.target.value)" rows="4" placeholder="Ceritakan motivasi Anda bergabung dengan karang taruna..."></textarea>
                </div>
              </div>
            </div>

            <!-- Step 2: Info RW (Membangun Katar) -->
            <div v-if="registrationType === 'rw'" v-show="currentStep === 1" class="step-content">
              <div class="step-head">
                <span class="bento-num">LANGKAH 02</span>
                <h3>{{ t('daftar.infoRW.title') }}</h3>
                <p>{{ t('daftar.infoRW.desc') }}</p>
              </div>
              <div class="form-grid">
                <div class="field">
                  <label for="statusPeran">{{ t('daftar.infoRW.statusPeran') }} <span class="req">*</span></label>
                  <select id="statusPeran" :value="form.statusPeran" @change="setField('statusPeran', $event.target.value)">
                    <option value="">Pilih</option>
                    <option value="Ketua RW">Ketua RW</option>
                    <option value="Sekretaris RW">Sekretaris RW</option>
                    <option value="Bendahara RW">Bendahara RW</option>
                    <option value="Ketua RT">Ketua RT</option>
                    <option value="Sekretaris RT">Sekretaris RT</option>
                    <option value="Ketua Karang Taruna Existing">Ketua Karang Taruna Existing</option>
                    <option value="Anggota Karang Taruna">Anggota Karang Taruna</option>
                    <option value="Pemuda / Anak Muda">Pemuda / Anak Muda</option>
                    <option value="Tokoh Masyarakat">Tokoh Masyarakat</option>
                    <option value="Ibu-Ibu PKK">Ibu-Ibu PKK</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <div class="field">
                  <label for="namaPeran">{{ t('daftar.infoRW.namaPeran') }}</label>
                  <input type="text" id="namaPeran" :value="form.namaPeran" @input="setField('namaPeran', $event.target.value)" placeholder="Contoh: Ketua RW 01 / Sekretaris RT 05">
                </div>
                <div class="field">
                  <label for="namaRW">{{ t('daftar.infoRW.namaRW') }} <span class="req">*</span></label>
                  <input type="text" id="namaRW" :value="form.namaRW" @input="setField('namaRW', $event.target.value)" placeholder="Contoh: RW 01 atau RW Kampung Baru">
                </div>
                <div class="field">
                  <label for="jumlahAnggota">{{ t('daftar.infoRW.jumlahPemuda') }} <span class="req">*</span></label>
                  <input type="number" id="jumlahAnggota" :value="form.jumlahAnggota" @input="setField('jumlahAnggota', $event.target.value)" placeholder="Perkiraan jumlah pemuda">
                </div>
                <div class="field">
                  <label for="ketuaRW">{{ t('daftar.infoRW.ketuaRW') }}</label>
                  <input type="text" id="ketuaRW" :value="form.ketuaRW" @input="setField('ketuaRW', $event.target.value)" placeholder="Nama ketua RW atau tokoh masyarakat">
                </div>
                <div class="field">
                  <label for="statusKatar">{{ t('daftar.infoRW.statusKatar') }}</label>
                  <select id="statusKatar" :value="form.statusKatar" @change="setField('statusKatar', $event.target.value)">
                    <option value="">Pilih</option>
                    <option value="Belum Ada">Belum Ada</option>
                    <option value="Baru Dibentuk">Baru Dibentuk</option>
                    <option value="Sudah Ada, Perlu Pengembangan">Sudah Ada, Perlu Pengembangan</option>
                  </select>
                </div>
                <div class="field full-width">
                  <label for="visiMisi">{{ t('daftar.infoRW.visiMisi') }}</label>
                  <textarea id="visiMisi" :value="form.visiMisi" @input="setField('visiMisi', $event.target.value)" rows="3" placeholder="Visi dan misi karang taruna di RW Anda..."></textarea>
                </div>
              </div>
            </div>

            <!-- Step 3: Kreativitas & Ide -->
            <div v-if="registrationType === 'rw'" v-show="currentStep === 2" class="step-content">
              <div class="step-head">
                <span class="bento-num">LANGKAH 03</span>
                <h3>{{ t('daftar.kreativitas.title') }}</h3>
                <p>{{ t('daftar.kreativitas.desc') }}</p>
              </div>
              <div class="form-grid">
                <div class="field full-width">
                  <label for="ideProgram">{{ t('daftar.kreativitas.ideProgram') }} <span class="req">*</span></label>
                  <textarea id="ideProgram" :value="form.ideProgram" @input="setField('ideProgram', $event.target.value)" rows="4" placeholder="Contoh: Program Taman Baca Anak, Kelompok Usaha Bersama, Turnamen Olahraga Rutin, Pelatihan Digital untuk Pemuda..."></textarea>
                </div>
                <div class="field full-width">
                  <label for="potensiLokal">{{ t('daftar.kreativitas.potensiLokal') }} <span class="req">*</span></label>
                  <textarea id="potensiLokal" :value="form.potensiLokal" @input="setField('potensiLokal', $event.target.value)" rows="3" placeholder="Contoh: UMKM lokal, lahan kosong untuk kebun bersama, seni budaya tradisional, dst."></textarea>
                </div>
                <div class="field full-width">
                  <label for="targetMasyarakat">{{ t('daftar.kreativitas.targetMasyarakat') }} <span class="req">*</span></label>
                  <textarea id="targetMasyarakat" :value="form.targetMasyarakat" @input="setField('targetMasyarakat', $event.target.value)" rows="3" placeholder="Contoh: Pemuda usia 15-30 tahun, ibu-ibu rumah tangga, lansia, anak-anak usia sekolah..."></textarea>
                </div>
                <div class="field full-width">
                  <label for="rencanaAksi">{{ t('daftar.kreativitas.rencanaAksi') }} <span class="req">*</span></label>
                  <textarea id="rencanaAksi" :value="form.rencanaAksi" @input="setField('rencanaAksi', $event.target.value)" rows="4" placeholder="Langkah-langkah konkret yang akan dilakukan di 3 bulan pertama pembentukan..."></textarea>
                </div>
                <div class="field full-width">
                  <label for="dukungan">{{ t('daftar.kreativitas.dukungan') }}</label>
                  <textarea id="dukungan" :value="form.dukungan" @input="setField('dukungan', $event.target.value)" rows="3" placeholder="Contoh: Pendanaan, pelatihan, fasilitas, pengurusan administrasi, koneksi dengan kelurahan..."></textarea>
                </div>
                <div class="field full-width">
                  <label for="motivasiRw">{{ t('daftar.kreativitas.motivasi') }} <span class="req">*</span></label>
                  <textarea id="motivasiRw" :value="form.motivasi" @input="setField('motivasi', $event.target.value)" rows="3" placeholder="Apa yang mendorong Anda ingin membangun karang taruna di RW?"></textarea>
                </div>
              </div>
            </div>

            <!-- Step 3: Konfirmasi (Kelurahan) -->
            <div v-if="registrationType === 'kelurahan'" v-show="currentStep === 2" class="step-content">
              <div class="step-head">
                <span class="bento-num">LANGKAH 03</span>
                <h3>{{ t('daftar.konfirmasi.title') }}</h3>
                <p>{{ t('daftar.konfirmasi.desc') }}</p>
              </div>
              <div class="confirm-grid">
                <div class="confirm-item">
                  <span class="confirm-label">Nama</span>
                  <span class="confirm-value">{{ form.nama || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Tempat, Tgl Lahir</span>
                  <span class="confirm-value">{{ form.ttl || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Jenis Kelamin</span>
                  <span class="confirm-value">{{ form.jk || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">No. WhatsApp</span>
                  <span class="confirm-value">{{ form.noHP || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Pendidikan</span>
                  <span class="confirm-value">{{ form.pendidikan || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Pekerjaan</span>
                  <span class="confirm-value">{{ form.pekerjaan || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Alamat</span>
                  <span class="confirm-value">{{ form.alamat || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Bidang</span>
                  <span class="confirm-value">{{ form.divisi.length ? form.divisi.join(', ') : '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Motivasi</span>
                  <span class="confirm-value">{{ form.motivasi || '-' }}</span>
                </div>
              </div>
            </div>

            <!-- Step 4: Konfirmasi (RW) -->
            <div v-if="registrationType === 'rw'" v-show="currentStep === 3" class="step-content">
              <div class="step-head">
                <span class="bento-num">LANGKAH 04</span>
                <h3>{{ t('daftar.konfirmasi.title') }}</h3>
                <p>{{ t('daftar.konfirmasi.desc') }}</p>
              </div>
              <div class="confirm-grid">
                <div class="confirm-item">
                  <span class="confirm-label">Nama</span>
                  <span class="confirm-value">{{ form.nama || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Tempat, Tgl Lahir</span>
                  <span class="confirm-value">{{ form.ttl || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Jenis Kelamin</span>
                  <span class="confirm-value">{{ form.jk || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">No. WhatsApp</span>
                  <span class="confirm-value">{{ form.noHP || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Pendidikan</span>
                  <span class="confirm-value">{{ form.pendidikan || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Pekerjaan</span>
                  <span class="confirm-value">{{ form.pekerjaan || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Alamat</span>
                  <span class="confirm-value">{{ form.alamat || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Status / Peran</span>
                  <span class="confirm-value">{{ form.statusPeran || '-' }}{{ form.namaPeran ? ' — ' + form.namaPeran : '' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">RW</span>
                  <span class="confirm-value">{{ form.namaRW || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Potensi Pemuda</span>
                  <span class="confirm-value">{{ form.jumlahAnggota ? form.jumlahAnggota + ' orang' : '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Ketua RW / Tokoh</span>
                  <span class="confirm-value">{{ form.ketuaRW || '-' }}</span>
                </div>
                <div class="confirm-item">
                  <span class="confirm-label">Status Katar</span>
                  <span class="confirm-value">{{ form.statusKatar || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Visi &amp; Misi</span>
                  <span class="confirm-value">{{ form.visiMisi || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Program Unggulan</span>
                  <span class="confirm-value">{{ form.ideProgram || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Potensi Lokal</span>
                  <span class="confirm-value">{{ form.potensiLokal || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Target Masyarakat</span>
                  <span class="confirm-value">{{ form.targetMasyarakat || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Rencana Aksi (3 Bulan)</span>
                  <span class="confirm-value">{{ form.rencanaAksi || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Dukungan</span>
                  <span class="confirm-value">{{ form.dukungan || '-' }}</span>
                </div>
                <div class="confirm-item full">
                  <span class="confirm-label">Motivasi</span>
                  <span class="confirm-value">{{ form.motivasi || '-' }}</span>
                </div>
              </div>
            </div>

            <!-- Navigation -->
            <div class="wizard-nav">
              <button v-if="currentStep > 0" type="button" class="btn btn-secondary" @click="prevStep">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
                {{ t('common.kembali') }}
              </button>
              <div class="wizard-nav-spacer"></div>
              <button v-if="currentStep < maxStep" type="button" class="btn btn-primary" @click="nextStep">
                {{ t('common.selanjutnya') }}
                <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
              <button v-if="currentStep === maxStep" type="button" class="btn btn-whatsapp" @click="submitForm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Kirim via WhatsApp
              </button>
            </div>
            <p class="draft-note">{{ t('daftar.draftNote') }}</p>
          </div>
        </div>
      </div>
    </section>

    <AppModal
      v-model="showConfirmModal"
      :title="t('daftar.modal.title')"
      :message="t('daftar.modal.msg')"
      :confirm-text="t('daftar.modal.confirm')"
      @confirm="actuallySubmit"
    />

    <AppToast
      :visible="showToast"
      :loading="toastLoading"
      :title="toastTitle"
      :message="toastMessage"
      :type="toastType"
    />
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { ref, computed } from 'vue'
import { useStore } from 'vuex'
import divisionData from '@/data/division.json'
import AppModal from '@/components/AppModal.vue'
import AppToast from '@/components/AppToast.vue'

const { t } = useI18n()
const store = useStore()

const registration = computed(() => store.state.forms.registration)
const form = computed(() => registration.value.data)
const registrationType = computed(() => registration.value.type)
const currentStep = computed(() => registration.value.step)
const hasDraft = computed(() => store.getters['forms/hasRegistrationDraft'])

const showConfirmModal = ref(false)
const showToast = ref(false)
const toastLoading = ref(false)
const toastTitle = ref('')
const toastMessage = ref('')
const toastType = ref('success')

const bidangOptions = divisionData.divisions.map((d) => d.name)

const kelurahanSteps = computed(() => [
  { label: t('daftar.kelSteps[0]') },
  { label: t('daftar.kelSteps[1]') },
  { label: t('daftar.kelSteps[2]') }
])

const rwStepsData = computed(() => [
  { label: t('daftar.rwSteps[0]') },
  { label: t('daftar.rwSteps[1]') },
  { label: t('daftar.rwSteps[2]') },
  { label: t('daftar.rwSteps[3]') }
])

const currentSteps = computed(() => {
  return registrationType.value === 'kelurahan' ? kelurahanSteps.value : rwStepsData.value
})

const maxStep = computed(() => currentSteps.value.length - 1)

function selectType(type) {
  store.commit('forms/SET_REG_TYPE', type)
}

function resetType() {
  store.commit('forms/RESET_REGISTRATION')
}

function setField(key, value) {
  store.commit('forms/SET_REG_FIELD', { key, value })
}

function toggleDivisi(name, checked) {
  const current = form.value.divisi || []
  const next = checked ? [...current, name] : current.filter((d) => d !== name)
  store.commit('forms/SET_REG_FIELD', { key: 'divisi', value: next })
}

function nextStep() {
  if (currentStep.value < maxStep.value) {
    store.commit('forms/SET_REG_STEP', currentStep.value + 1)
  }
}

function prevStep() {
  if (currentStep.value > 0) {
    store.commit('forms/SET_REG_STEP', currentStep.value - 1)
  }
}

function submitForm() {
  showConfirmModal.value = true
}

function actuallySubmit() {
  showConfirmModal.value = false
  toastLoading.value = true
  showToast.value = true

  const phone = '6285817048266'
  let text = ''

  if (registrationType.value === 'kelurahan') {
    text = `*FORMULIR PENDAFTARAN ANGGOTA*
*Karang Taruna Kel. Sukamaju*
Jenis: Gabung ke Karang Taruna Kelurahan

*DATA DIRI*
Nama: ${form.value.nama}
Tmp/Tgl Lahir: ${form.value.ttl}
Jenis Kelamin: ${form.value.jk}
No. WhatsApp: ${form.value.noHP}
Pendidikan: ${form.value.pendidikan}
Pekerjaan: ${form.value.pekerjaan || '-'}
Alamat: ${form.value.alamat}

*INFORMASI ORGANISASI*
Bidang: ${form.value.divisi.join(', ') || '-'}
Motivasi: ${form.value.motivasi}

---
Dikirim melalui form pendaftaran website`
  } else {
    text = `*FORMULIR PENDAFTARAN KATAR RW*
*Karang Taruna Kel. Sukamaju*
Jenis: Membangun Katar di RW

*DATA DIRI*
Nama: ${form.value.nama}
Tmp/Tgl Lahir: ${form.value.ttl}
Jenis Kelamin: ${form.value.jk}
No. WhatsApp: ${form.value.noHP}
Pendidikan: ${form.value.pendidikan}
Pekerjaan: ${form.value.pekerjaan || '-'}
Alamat: ${form.value.alamat}

*STATUS / PERAN*
Status: ${form.value.statusPeran}
${form.value.namaPeran ? 'Di: ' + form.value.namaPeran : ''}

*INFORMASI RW*
RW: ${form.value.namaRW}
Ketua RW / Tokoh: ${form.value.ketuaRW || '-'}
Potensi Pemuda: ${form.value.jumlahAnggota ? form.value.jumlahAnggota + ' orang' : '-'}
Status Katar: ${form.value.statusKatar || '-'}
Visi & Misi: ${form.value.visiMisi || '-'}

*KREATIVITAS & IDE*
Program Unggulan: ${form.value.ideProgram}
Potensi Lokal: ${form.value.potensiLokal}
Target Masyarakat: ${form.value.targetMasyarakat}
Rencana Aksi (3 Bulan): ${form.value.rencanaAksi}
Dukungan: ${form.value.dukungan || '-'}
Motivasi: ${form.value.motivasi}

---
Dikirim melalui form pendaftaran website`
  }

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`

  setTimeout(() => {
    window.open(url, '_blank')
    toastLoading.value = false
    toastTitle.value = t('daftar.toast.sent')
    toastMessage.value = t('daftar.toast.sentMsg')
    toastType.value = 'success'
    setTimeout(() => {
      showToast.value = false
      resetType()
    }, 2500)
  }, 1800)
}
</script>

<style scoped>
.outline-title {
  color: transparent;
  -webkit-text-stroke: 1.4px var(--text);
}

/* Type Selection */
.type-card {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  color: inherit;
  width: 100%;
}

.type-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 0.5rem;
}

.type-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}

.type-card h3 {
  font-family: var(--font-body);
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.01em;
  text-transform: none;
}

.type-card p {
  color: var(--text-2);
  font-size: 0.87rem;
  line-height: 1.65;
}

.type-meta {
  width: 100%;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--text-3);
}

.type-card:hover .type-meta svg {
  transform: translateX(3px);
  color: var(--text);
}

.type-meta svg {
  transition: transform 0.25s var(--ease), color 0.25s;
}

/* Wizard */
.wizard-wrapper {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.wizard-progress {
  display: flex;
  justify-content: space-between;
  gap: 0.35rem;
  padding: 0.85rem 0.75rem;
}

.progress-step {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  position: relative;
  text-align: center;
}

.progress-step::before {
  content: '';
  position: absolute;
  top: 15px;
  left: -50%;
  width: 100%;
  height: 2px;
  background: var(--border);
  z-index: 0;
  transition: background 0.3s;
}

.progress-step:first-child::before {
  display: none;
}

.progress-step.active::before {
  background: var(--accent);
}

.step-circle {
  position: relative;
  z-index: 1;
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  display: grid;
  place-items: center;
  background: var(--surface-2);
  border: 1px solid var(--border);
  color: var(--text-3);
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.72rem;
  transition: var(--transition);
}

.progress-step.active .step-circle {
  background: var(--accent);
  border-color: transparent;
  color: var(--accent-fg);
}

[data-theme='light'] .progress-step.active .step-circle {
  background: var(--ink);
  color: var(--acid);
}

.progress-step.current .step-circle {
  box-shadow: 0 0 0 3px var(--focus-ring);
}

.step-label {
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--text-3);
  line-height: 1.3;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.progress-step.active .step-label {
  color: var(--text);
}

.wizard-type-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.wizard-type-badge {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.draft-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  text-transform: none;
  letter-spacing: 0.01em;
}

.change-type-btn {
  padding: 0.38rem 0.65rem;
  border-radius: var(--radius-xs);
  border: 1px solid var(--border);
  font-family: var(--font-mono);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: var(--text-2);
  background: var(--surface);
  transition: var(--transition-fast);
}

.change-type-btn:hover {
  border-color: var(--border-strong);
  color: var(--text);
}

.wizard-content {
  padding: clamp(1rem, 3vw, 1.9rem);
}

.step-head {
  margin-bottom: 1.1rem;
}

.step-head h3 {
  font-family: var(--font-body);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-transform: none;
  line-height: 1.3;
  margin: 0.25rem 0 0.3rem;
}

.step-head p {
  color: var(--text-2);
  font-size: 0.86rem;
  line-height: 1.55;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.8rem;
}

.field.full-width {
  grid-column: 1 / -1;
}

.checkbox-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.45rem;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface-2);
  font-size: 0.82rem;
  line-height: 1.35;
  cursor: pointer;
  transition: var(--transition-fast);
}

.checkbox-label:hover {
  border-color: var(--border-strong);
}

.checkbox-label.checked {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
}

[data-theme='light'] .checkbox-label.checked {
  border-color: var(--ink);
}

.checkbox-label input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.checkbox-box {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 1.5px solid var(--border-strong);
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: transparent;
  transition: var(--transition-fast);
  background: var(--surface);
}

.checkbox-label.checked .checkbox-box {
  background: var(--accent);
  border-color: transparent;
  color: var(--accent-fg);
}

[data-theme='light'] .checkbox-label.checked .checkbox-box {
  background: var(--ink);
  color: var(--acid);
}

.confirm-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.5rem;
}

.confirm-item {
  padding: 0.7rem 0.75rem;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  min-width: 0;
}

.confirm-item.full {
  grid-column: 1 / -1;
}

.confirm-label {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.56rem;
  font-weight: 600;
  color: var(--text-3);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.25rem;
}

.confirm-value {
  font-weight: 600;
  font-size: 0.86rem;
  line-height: 1.5;
  word-break: break-word;
}

.wizard-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
}

.wizard-nav-spacer {
  flex: 1;
}

.wizard-nav .btn {
  flex: 0 1 auto;
}

.draft-note {
  margin-top: 0.75rem;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 0.6rem;
  letter-spacing: 0.03em;
  color: var(--text-3);
}

@media (min-width: 480px) {
  .confirm-grid {
    grid-template-columns: 1fr 1fr;
  }
  .step-label {
    font-size: 0.6rem;
  }
}

@media (min-width: 640px) {
  .type-card {
    grid-column: span 3;
  }
  .form-grid {
    grid-template-columns: 1fr 1fr;
  }
  .checkbox-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 960px) {
  .bento.type-selection {
    grid-template-columns: repeat(12, minmax(0, 1fr));
  }
  .type-card {
    grid-column: span 6;
    padding: clamp(1.4rem, 2.5vw, 2rem);
  }
  .type-card h3 {
    font-size: 1.25rem;
  }
  .wizard-progress {
    padding: 1rem 1.25rem;
  }
  .step-label {
    font-size: 0.64rem;
  }
}
</style>
