<template>
    <div>
        <h2 class="page-title">➕ Add New Vocabulary Word</h2>
        
        <form @submit.prevent="addWord" class="custom-form">
            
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
                <input type="submit" value="Add Word" class="custom-button success-button">
            </div>
        </form>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'WordCreate',
    data() {
        return {
            word: {
                Term: '',
                Meaning: '',
                PartOfSpeech: '' 
            }
        }
    },
    methods: {
        addWord() {
            axios.post('http://localhost:4000/words/add', this.word)
                .then(() => {
                    alert("Word added successfully!");
                    this.$router.push({ name: 'Index' }); 
                })
                .catch(err => console.error("Error adding data:", err));
        }
    }
}
</script>

<style scoped>
.custom-form { max-width: 500px; padding: 20px; border: 1px solid #ccc; border-radius: 8px; background-color: #f9f9f9; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input[type="text"], .form-group input[type="number"] { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; }
</style>