<template>
    <button class="custom-button delete-button" @click="confirmAndDelete">
        Delete
    </button>
</template>

<script>
import axios from 'axios';

export default {
    name: 'DeleteButton',
    props: {
        wordId: { // This component receives the ID of the word to be deleted
            type: String,
            required: true
        }
    },
    methods: {
        confirmAndDelete() {
            // Displays a confirmation dialog before proceeding
            if (confirm("Are you sure you want to delete this word?")) {
                this.deleteWord();
            }
        },
        deleteWord() {
            // Calls the DELETE API endpoint
            axios.get('http://localhost:4000/words/delete/' + this.wordId)
                .then(() => {
                    alert("Word successfully deleted!"); // Translated success message
                    // Emits a custom event to the parent (WordIndex.vue) 
                    // instructing it to refresh the list
                    this.$emit('deleted'); 
                })
                .catch(err => console.error("Error deleting:", err)); // Translated error message
        }
    }
}
</script>

<style scoped>
/* Styles specific to the delete button */
.custom-button {
    padding: 8px 15px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    text-decoration: none;
    display: inline-block;
    transition: background-color 0.3s;
}
.delete-button { 
    background-color: #D9534F; /* Red */
    color: white; 
}
.delete-button:hover { 
    background-color: #C9302C; 
}
</style>