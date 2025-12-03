<template>
    <div>
        <h2 class="page-title">✏️ Edit Vocabulary Word</h2>
        
        <form @submit.prevent="updateWord" class="custom-form">
            
            <div class="form-group">
                <label for="term">Vocabulary (Term):</label>
                <input type="text" id="term" v-model="word.Term" required>
            </div>
            
            <div class="form-group">
                <label for="meaning">Meaning:</label>
                <input type="text" id="meaning" v-model="word.Meaning">
            </div>
            
            <div class="form-group">
                <label for="pos">Part of Speech:</label>
                <input type="text" id="pos" v-model="word.PartOfSpeech"> 
            </div>
            
            <div class="form-group">
                <input type="submit" value="Update" class="custom-button edit-button">
            </div>
        </form>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'WordEdit',
    data() {
        return {
            word: {} 
        }
    },
    created() {
        let id = this.$route.params.id;
        axios.get('http://localhost:4000/words/' + id)
            .then(response => {
                this.word = response.data;
            })
            .catch(function (error) {
                console.error("Error fetching data for editing:", error);
            });
    },
    methods: {
        updateWord() {
            // Confirm Dialog trước khi Update
            if (confirm("Are you sure you want to update this word?")) {
                axios.post('http://localhost:4000/words/update/' + this.$route.params.id, this.word)
                    .then(() => {
                        alert("Word updated successfully!");
                        this.$router.push({ name: 'Index' }); 
                    })
                    .catch(err => console.error("Error updating data:", err));
            } 
        }
    }
}
</script>

<style scoped>
/* CSS Variables */
:root {
    --edit-base-color: #4A90E2; 
    --edit-hover-color: #3A7AD2; 
    --edit-active-color: #2D6CAE; 
}

/* Form Styles */
.custom-form { 
    max-width: 500px; 
    padding: 20px; 
    border: 1px solid #ccc; 
    border-radius: 8px; 
    background-color: #f9f9f9; 
    margin-top: 20px;
}
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input[type="text"], .form-group input[type="number"] { 
    width: 100%; 
    padding: 10px; 
    border: 1px solid #ccc; 
    border-radius: 4px; 
}

/* Button Styles */
.custom-button {
    padding: 10px 20px; 
    border: 1px solid var(--edit-hover-color); 
    border-radius: 8px; 
    cursor: pointer;
    font-size: 14px;
    font-weight: 700; 
    text-decoration: none;
    display: inline-block;
    color: rgb(31, 146, 59); 
    transition: all 0.3s ease-in-out; 
    
    /* Blue Gradient */
    background: linear-gradient(180deg, var(--edit-base-color) 0%, var(--edit-hover-color) 100%);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15), 0 1px 3px rgba(0, 0, 0, 0.08); 
}

/* Hover Effect */
.edit-button:hover { 
    background: linear-gradient(180deg, var(--edit-hover-color) 0%, var(--edit-base-color) 100%);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.25); 
    transform: translateY(-2px); 
}

/* Active Effect */
.edit-button:active {
    background-color: var(--edit-active-color); 
    transform: translateY(0); 
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}
</style>