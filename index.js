import express from 'express';
import mongoose from 'mongoose';
import Person from './models/person.js';
const app = express();


app.use(express.json());
app.use(express.urlencoded({extended: true}));

mongoose.connect(
    'mongodb://localhost:27017/myFirstDatabase',
)
.then(() => {
    console.log('[INFO] Conectou ao banco!')
    app.listen(3000,() => {
        console.log('[INFO] Servido rodano na porta 3000')
    })
})
.catch((err) => console.log(err))


app.post('/person', async (req, res)=> {
    const {name, salary, approved} =  req.body;

    if(!name || !salary || approved === undefined) {
        return res.status(422).json({error: 'Campos obrugatorios faltandol!'})
    }



    try  {
        const savePerson = await Person.create( {
            name,
            salary,
            approved
        });

        console.debug('[DEBUG] Pessoa inserida:', savePerson)
        res.status(200).json({message: 'Pessoa inserida com sucesso!'});

    } catch(error) {
       res.status(500).json({error: error.message})
    }
});


app.get('/person', async (req, res) => {
    try {
        const people = await Person.find({}, '_id name salary approved')
        res.status(200).json(people)
    } catch(error) {
        
    }
})

app.get('/person/:id', async (req, res)=> {
    const id = req.params.id

    try {
        const person = await Person.findOne({_id: id}, 'name salary approved')

        if(!person) {
             res.status(422).json({ message: 'Usuário não encontrado! '})
            return
        }

        res.status(200).json(person)
    } catch(error) {
        res.status(500).json({error: error})
    }
})

app.patch('/person/:id', async(req, res) => {
    const id = req.params.id

    const person = {
        name,
        salary,
        approved
    }

    try {
        const updatedPerson = await Person.updateOne({_id: id}, person)
        if(updatedPerson.matchedCount ===0) {
            res.status(422).json({message: 'Usuário não encontrado!'})
            return
        }

        res.status(200).json(person)
    } catch(error) {
        res.status(500).json({error: error})
    }
})



app.get('/', (req, res) => {
    res.json({message: 'Oi Express'})
    console.debug('[DEBUG] Requisicao recebida com sucesso!')
})








