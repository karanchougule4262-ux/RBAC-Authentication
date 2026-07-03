module.exports = (...permissions) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const userPermissions = req.user.permissions || [];

        const hasPermission = permissions.every(permission =>
            userPermissions.includes(permission)
        );

        if (!hasPermission) {
            return res.status(403).json({
                message: "Access Denied"
            });
        }

        next();
    };
};