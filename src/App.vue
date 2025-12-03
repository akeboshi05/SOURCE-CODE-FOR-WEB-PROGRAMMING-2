<template>
    <div id="app">
        <header class="main-header">
            <router-link to="/" class="brand-logo">MEVN CRUD Demo</router-link>
            <nav class="main-nav">
                <ul>
                    <li><router-link to="/">List</router-link></li>
                    <li><router-link to="/create">Add New</router-link></li>
                    <li><router-link to="/about">About</router-link></li>
                    <li><router-link to="/test">Test Server</router-link></li>
                </ul>
            </nav>
        </header>
        <main class="content-area">
            <router-view />
        </main>
    </div>
</template>

<script>
export default {
    name: 'App'
}
</script>

<style>
/* Base Layout CSS */
* { box-sizing: border-box; margin: 0; padding: 0; font-family: sans-serif; }
#app { color: #333; }
.content-area { padding: 20px; max-width: 1000px; margin: 0 auto; }

/* Header and Navigation Styles */
.main-header { background-color: #4A90E2; padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); }
.brand-logo { color: white; text-decoration: none; font-size: 1.5rem; font-weight: bold; }
.main-nav ul { list-style: none; display: flex; }
.main-nav li { margin-left: 20px; }
.main-nav a { color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px; transition: background-color 0.3s; }
.main-nav a:hover, .main-nav a.router-link-exact-active { background-color: rgba(255, 255, 255, 0.2); }

/* Common Styles for Forms and Tables (Translated titles/comments where necessary) */
.page-title { margin-bottom: 25px; color: #4A90E2; }
.custom-form { max-width: 500px; padding: 20px; border: 1px solid #ccc; border-radius: 8px; background-color: #f9f9f9; }
.form-group { margin-bottom: 15px; }
.form-group label { display: block; margin-bottom: 5px; font-weight: bold; }
.form-group input[type="text"], .form-group input[type="number"] { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; }
.custom-button { padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; text-decoration: none; display: inline-block; }
.success-button { background-color: #5CB85C; color: white; }
.success-button:hover { background-color: #4CAE4C; }
</style>