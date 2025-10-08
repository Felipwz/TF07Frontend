
import UserModel from "../../../Models/UserModel.js";

export default async function UserViewController(request, response) {
  try {
    // Buscar todos os usuários
    const users = await UserModel.findAll({
      attributes: ["id", "name", "email", "photo", "created_at"],
      order: [["created_at", "DESC"]],
    });

    // Preparar variáveis para a view
    const currentUser = request.user; // Usuário atual do middleware JWT
    const usersList = users; // Lista de todos os usuários

    return response.render("users", {
      header: "Aula 07 - V de Views, SSR e SSG",
      user: currentUser,
      users: usersList,
    });
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return response.status(500).render("error", {
      header: "Erro",
      message: "Erro interno do servidor",
    });
  }
};
