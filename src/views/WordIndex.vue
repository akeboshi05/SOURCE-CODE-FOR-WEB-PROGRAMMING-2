<template>
    <div>
        <h2 class="page-title">📖 VOCABBUILDER</h2>
        
        <div class="top-bar">
            <router-link to="/create" class="custom-button success-button">➕ Add new words</router-link>

            <div class="search-box">
                <input 
                    type="text" 
                    v-model="searchQuery" 
                    placeholder="Search term, meaning or type..." 
                    class="search-input"
                >
            </div>
        </div>

        <div v-if="filteredWords.length === 0" class="empty-message">
            No words found matching your search.
        </div>

        <table v-else class="data-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Vocabulary (Term)</th>
                    <th>Meaning</th>
                    <th>Part of Speech</th> 
                    <th class="actions-column">Action</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="(word, index) in filteredWords" :key="word._id">
                    <td>{{ index + 1 }}</td>
                    <td><span class="term-highlight">{{ word.Term }}</span></td>
                    <td>{{ word.Meaning }}</td>
                    <td>
                        <span :class="['status-tag', word.PartOfSpeech ? word.PartOfSpeech.toLowerCase() : 'other']">
                            {{ word.PartOfSpeech || 'N/A' }}
                        </span>
                    </td>
                    <td class="actions-column">
                        <div class="action-buttons-group">
                            <router-link :to="{name: 'Edit', params: { id: word._id }}" class="custom-button edit-button">Edit</router-link>
                            
                            <DeleteButton 
                                :word-id="word._id" 
                                @deleted="fetchWords" 
                            />
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
import axios from 'axios';
import DeleteButton from '../components/DeleteButton.vue'; 

export default {
    name: 'WordIndex',
    components: {
        DeleteButton
    },
    data() {
        return {
            words: [], 
            searchQuery: '' 
        };
    },

    computed: {
        filteredWords() {
      
            if (!this.searchQuery) {
                return this.words;
            }
            
        
            const query = this.searchQuery.toLowerCase();

        
            return this.words.filter(word => {
                const term = word.Term ? word.Term.toLowerCase() : '';
                const meaning = word.Meaning ? word.Meaning.toLowerCase() : '';
                const pos = word.PartOfSpeech ? word.PartOfSpeech.toLowerCase() : '';

    
                return term.includes(query) || meaning.includes(query) || pos.includes(query);
            });
        }
    },
    created() {
        this.fetchWords();
    },
    methods: {
        fetchWords() {
            axios.get('http://localhost:4000/words/')
                .then(response => {
                    this.words = response.data;
                })
                .catch(error => console.error("Error fetching data:", error));
        }
    }
}
</script>

<style scoped>
.page-title { margin-bottom: 25px; color: #4A90E2; }


.top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    flex-wrap: wrap;
    gap: 10px;
}


.search-box {
    flex-grow: 1;
    max-width: 300px; 
}
.search-input {
    width: 100%;
    padding: 10px 15px;
    border: 1px solid #ccc;
    border-radius: 20px; 
    outline: none;
    transition: border-color 0.3s;
}
.search-input:focus {
    border-color: #4A90E2;
    box-shadow: 0 0 5px rgba(74, 144, 226, 0.3);
}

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
.success-button { background-color: #5CB85C; color: white; }
.edit-button { background-color: #4A90E2; color: white; }
.edit-button:hover { background-color: #3A7AD2; }

.data-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 15px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.data-table th, .data-table td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #ddd;
}
.data-table th { background-color: #f5f5f5; font-weight: bold; color: #555; }
.data-table tbody tr:hover { background-color: #f9f9f9; }

.actions-column { text-align: center; width: 200px; }
.action-buttons-group { display: flex; justify-content: space-between; align-items: center; padding: 0 5px; }

.status-tag { padding: 5px 10px; border-radius: 12px; font-weight: bold; font-size: 0.85em; color: white; }
.noun { background-color: #007bff; } .verb { background-color: #28a745; }
.adjective { background-color: #ffc107; color: #333;} .other, .n-a { background-color: #6c757d; }
.term-highlight { font-weight: bold; color: #333; }
</style>