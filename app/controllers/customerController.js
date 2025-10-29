const Customer = require("../models/customerModel")



exports.createCustomer = async (req, res) => {
    try {
        const newCustomer = new Customer(req.body)
        await newCustomer.save()
        res.status(200).json({
            message: "customer created",
            data: newCustomer
        })
    } catch (error) {
        res.status(500).json(error.message)
    }
}


exports.getAllCustomers = async (req, res) => {
    try {
        const allCustomers = await Customer.find()
        return res.status(200).json({ ourCustomers: allCustomers })
    } catch (error) {
        res.status(500).json(error.message)
    }
}

exports.updateCustomer = async (req, res) => {
    try {
        const { name, contactInfo, status } = req.body
        const id = req.params.id
        const updated = await Customer.findByIdAndUpdate(id, { name, contactInfo, status }, { new: true })
        return res.status(200).json({ updatedCustomer: updated })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}




exports.deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params
        await Customer.findByIdAndDelete(id)
        res.status(204).json({ message: "Customer deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}