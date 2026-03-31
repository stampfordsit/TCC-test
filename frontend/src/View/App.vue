<template>
  <div class="page">
    <div class="form-section">
      <div class="card">
        <h2>TCC Test Profile</h2>

        <div class="avatar">
          <img :src="preview || defaultAvatar" />
        </div>

        <div class="file-upload">
          <label>
            📁 Choose Profile Image
            <input type="file" @change="handleFile" />
          </label>
          <p class="error-text-file" v-if="errors.profileBase64">{{ errors.profileBase64 }}</p>
        </div>

        <div class="form-row">
          <div class="form-group">
            <input v-model="form.firstName" placeholder="First Name" :class="{ 'input-error': errors.firstName }"
              @input="clearError('firstName')" />
            <p class="error-text" v-if="errors.firstName">{{ errors.firstName }}</p>
          </div>
          <div class="form-group">
            <input v-model="form.lastName" placeholder="Last Name" :class="{ 'input-error': errors.lastName }"
              @input="clearError('lastName')" />
            <p class="error-text" v-if="errors.lastName">{{ errors.lastName }}</p>
          </div>
        </div>


        <div class="form-row">
          <div class="form-group">
            <input v-model="form.email" placeholder="Email" :class="{ 'input-error': errors.email }"
              @input="clearError('email')" />
            <p class="error-text" v-if="errors.email">{{ errors.email }}</p>
          </div>
          <div class="form-group">
            <input v-model="form.phone" placeholder="Phone Number" :class="{ 'input-error': errors.phone }"
              @input="clearError('phone')" />
            <p class="error-text" v-if="errors.phone">{{ errors.phone }}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <input type="date" v-model="form.birthDate" :class="{ 'input-error': errors.birthDate }"
              @input="clearError('birthDate')" />
            <p class="error-text" v-if="errors.birthDate">{{ errors.birthDate }}</p>
          </div>
          <div class="form-group">
            <select v-model="form.occupation" :class="{ 'input-error': errors.occupation }"
              @change="clearError('occupation')">
              <option value="">Select Occupation</option>
              <option>Developer</option>
              <option>Designer</option>
              <option>Manager</option>
            </select>
            <p class="error-text" v-if="errors.occupation">{{ errors.occupation }}</p>
          </div>
        </div>

        <div class="gender-options">
          <div class="gender-item" :class="{ active: form.sex === 'Male' }" @click="selectSex('Male')">
            Male
          </div>

          <div class="gender-item" :class="{ active: form.sex === 'Female' }" @click="selectSex('Female')">
            Female
          </div>
        </div>

        <p class="error-text" v-if="errors.sex">{{ errors.sex }}</p>

        <button class="btn" @click="save">Save Change</button>
        <button class="clear-btn" @click="clear">Clear</button>
      </div>
    </div>

    <div class="preview-section">
      <div class="list-card">

        <h3>User List</h3>

        <div v-for="user in users" :key="user.id" class="user-item">
          <img :src="'data:image/png;base64,' + user.profileBase64" />

          <div class="info">
            <strong>{{ user.firstName }} {{ user.lastName }}</strong>
            <p>{{ user.email }}</p>
            <p>{{ user.phone }}</p>
          </div>

          <div class="meta">
            <span>{{ formatDate(user.birthDate) }}</span>
            <span>{{ user.sex }}</span>
            <span>{{ user.occupation }}</span>
          </div>
        </div>

      </div>
    </div>


    <div v-if="success" class="overlay">
      <div class="popup">

        <div class="icon">✔</div>

        <h2>Success</h2>
        <p>Data saved successfully (ID: {{ savedId }})</p>

        <button class="ok-btn" @click="closePopup">OK</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import app from "../Script/App";
import "../Style/App.css";

const {
  form,
  preview,
  success,
  savedId,
  handleFile,
  save,
  clear,
  errors,
  clearError,
  selectSex,
  closePopup,
  users,
  formatDate
} = app();

const defaultAvatar = "https://i.pravatar.cc/150";
</script>