class BaseController {
    constructor(service) {
        this.service = service;
    }

    async create(req, res, next) {
        try {
            const result = await this.service.create(req.body);
            res.status(201).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async find(req, res, next) {
        try {
            const result = await this.service.find();
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const result = await this.service.findById(req.params.id);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const result = await this.service.update(req.params.id, req.body);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            const result = await this.service.delete(req.params.id);
            res.status(200).json({ success: true, data: result });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = BaseController;
