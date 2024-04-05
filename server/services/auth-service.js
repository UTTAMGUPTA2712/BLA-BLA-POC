const { transaction_repository_obj } = require("../repositories/transaction-repositories");
const { generate_token } = require("../lib/utils");
const { user_repository_obj } = require("../repositories/user-repositories");
const { custom_error } = require("../lib/error_handler");

exports.login = async (email, password) => {
  const user = await user_repository_obj.get_user_by_email_and_password(email, password);
  if (user) {
    if (user.status !== "active") throw new custom_error("User is not active.", 400);
    const userdata = user.toJSON();
    const token = await generate_token(userdata);
    return { token, user: userdata };
  } else return null;
}

exports.register = async (user) => {
  const transaction = await transaction_repository_obj.start_transaction();
  try {
    const new_user = await user_repository_obj.create_user(user, transaction);
    const token = await generate_token(new_user);

    transaction_repository_obj.commit_transaction(transaction);
    return { token, user: new_user };
  } catch (error) {
    transaction_repository_obj.rollback_transaction(transaction);
    throw error;
  }
}