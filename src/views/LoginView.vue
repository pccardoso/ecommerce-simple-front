<template>

    <input type="text" v-model="payload.email">
    <input type="password" v-model="payload.password">

    <button @click="actionLoginUser">Login</button>

</template>

<script>

    import { useAuthStore } from '../store/auth';

    export default {
        name: "LoginView",
        data(){
            return {
                payload: {
                    email: '',
                    password: '',
                    device_name: 'Oie-NAVE'
                },
            }
        },
        props: {

        },
        mounted(){

        },
        methods:{
            async actionLoginUser(){

                try{

                    const auth = useAuthStore();

                    await auth.login(this.payload);

                    if(auth.isAuthenticated){
                        this.$router.push('/');
                    }

                }catch(error){
                    console.log(`Erro na requisição: ${error}`);
                }

            }
        }

    }

</script>