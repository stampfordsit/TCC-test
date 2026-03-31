import { reactive, ref, onMounted } from "vue";
import axios from "axios";

export default function App() {
    const form = reactive({
        email: "",
        phone: "",
        birthDate: "",
        occupation: "",
        profileBase64: ""
    });

    const preview = ref("");
    const success = ref(false);
    const savedId = ref("");

    const handleFile = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onload = () => {
            preview.value = reader.result;
            form.profileBase64 = reader.result.split(",")[1];
        };

        reader.readAsDataURL(file);
        errors.profileBase64 = "";
    };

    const save = async () => {
        if (!validate()) return;

        const res = await axios.post("http://localhost:5141/api/UserProfile", form);

        savedId.value = res.data.id;
        success.value = true;

        await loadUsers();
    };

    const closePopup = () => {
        success.value = false;
        clear();
    };

    const clear = () => {
        form.email = "";
        form.phone = "";
        form.birthDate = "";
        form.occupation = "";
        form.profileBase64 = "";
        preview.value = "";
        form.firstName = "";
        form.lastName = "";
        form.sex = "";

        Object.keys(errors).forEach(key => {
            errors[key] = "";
        });
    };

    const errors = reactive({
        email: "",
        phone: "",
        birthDate: "",
        occupation: "",
        profileBase64: ""
    });

    const validate = () => {
        let isValid = true;

        // reset
        Object.keys(errors).forEach(key => errors[key] = "");

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^[0-9]{9,10}$/;

        if (!form.email) {
            errors.email = "Please fill in Email";
            isValid = false;
        } else if (!emailRegex.test(form.email)) {
            errors.email = "Email is not correct";
            isValid = false;
        }

        if (!form.phone) {
            errors.phone = "Please fill in Phone Number";
            isValid = false;
        } else if (!phoneRegex.test(form.phone)) {
            errors.phone = "Phone Number is not correct";
            isValid = false;
        }

        if (!form.birthDate) {
            errors.birthDate = "Please fill in Birth Date";
            isValid = false;
        }

        if (!form.occupation) {
            errors.occupation = "Please fill in Occupation";
            isValid = false;
        }

        if (!form.profileBase64) {
            errors.profileBase64 = "Please upload profile image";
            isValid = false;
        }

        if (!form.firstName) {
            errors.firstName = "Please fill in First Name";
            isValid = false;
        }

        if (!form.lastName) {
            errors.lastName = "Please upload profile image";
            isValid = false;
        }

        if (!form.sex) {
            errors.sex = "Please select Sex";
            isValid = false;
        }

        return isValid;
    };

    const clearError = (field) => {
        errors[field] = "";
    };

    const selectSex = (value) => {
        form.sex = value;
        errors.sex = "";
    };

    const users = ref([]);
    const loadUsers = async () => {
        const res = await axios.get("http://localhost:5141/api/UserProfile");
        users.value = res.data;
    };

    onMounted(() => {
        loadUsers();
    });

    const formatDate = (date) => {
        if (!date) return "-";

        const d = new Date(date);
        return d.toLocaleDateString("en-GB"); // dd/mm/yyyy
    };

    return {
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
        loadUsers,
        users,
        formatDate
    };
}