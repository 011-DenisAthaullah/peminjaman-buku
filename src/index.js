import express from "express";

const app = express();
app.use(express.json());

let dataBuku = [
    {id: 1, name: "komik", status: true},
    {id: 2, name: "novel", status: true},
    {id: 3, name: "tema", status: true},
    {id: 4, name: "majalah", status: true},
    {id: 5, name: "cerita", status: true},
]

app.get("/buku", (req, res) => {
    res.json(dataBuku);
});

app.post("/buku", (req, res) => {
    const {name, status} =req.body;
    const newBuku = {id: dataBuku.length +1, name: name, status: status};
    dataBuku.push(newBuku)
    res.status(201).json({msg:"buku berhasil ditambahkan", data: newBuku})
});

app.get("/buku/:id", (req, res) => {
    const {id} = req.params;
    const bukuId = dataBuku.find((item) => item.id == id);
    console.log(bukuId);
    if(bukuId){
        res.status(200).json({msg: "succsess", data: bukuId});
    }

    if(!bukuId){
        res.status(404).json({msg: "buku tidak ditemukan"})
    };
})

app.put("/buku/:id", (req, res) => {
    const {id} = req.params;
    const updateBuku = dataBuku.find((item) => item.id == id)
    if(updateBuku){
        updateBuku.name = req.body.name
        updateBuku.status = req.body.status
        res.status(200).json({msg: "buku berhasil di update", data: updateBuku})
    }else{
        res.status(404).json({msg: "buku tidak ditemukan"})
    }
})

app.put("/buku/:id/pinjam", (req, res) => {
    const {id} = req.params;
    const pinjam = dataBuku.find((item) => item.id == id);
    if(!pinjam){
        res.status(404).json({msg: "buku tidak ditemukan"});
    }
    if(!pinjam.status) {
        res.status(400).json({msg:"buku tidak tersedia"});
    }
    pinjam.status = false;
    res.status(200).json({msg: "buku berhasil di pinjam"})
})

app.put("/buku/:id/kembali", (req, res) => {
    const {id} = req.params;
    const kembali = dataBuku.find((item) => item.id == id);
    if(!kembali){
        res.status(404).json({msg: "buku tidak ditemukan"});
    }
    if(!kembali.status) {
        res.status(400).json({msg:"buku tidak tersedia"});
    }
    kembali.status = true;
    res.status(200).json({msg: "buku berhasil di kembalikan"})
})


app.delete("/buku/:id", (req, res) => {
    const id = Number(req.params.id);
    dataBuku= dataBuku.filter((item) => item.id !== id)
    res.status(200).json({msg:"buku berhasil dihapus"})
})

app.listen(5500, () => console.log("Server running on http://localhost:5500"))