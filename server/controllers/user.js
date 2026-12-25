import User from "../models/User.js";

//Read

export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const profile = user.toJSON();
    // Only the account owner may see their email
    if (id !== req.user.id) delete profile.email;
    res.status(200).json(profile);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

export const getUserFriends = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    const friends = await Promise.all(
      user.friends.map((id) => User.findById(id))
    );
    const formatted = friends.map(
      ({ _id, firstName, lastName, occupation, location, picturePath }) => {
        return {
          _id,
          firstName,
          lastName,
          occupation,
          location,
          picturePath,
        };
      }
    );
    res.status(200).json(formatted);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

//PATCH

export const addRemoveFriend = async (req, res) => {
  try {
    const { id, friendId } = req.params;
    if (id !== req.user.id)
      return res.status(403).json({ message: "You can only edit your own friends" });
    if (id === friendId)
      return res.status(400).json({ message: "You can't add yourself as a friend" });

    const user = await User.findById(id);
    const friend = await User.findById(friendId);
    if (!user || !friend)
      return res.status(404).json({ message: "User not found" });

    // Stored ids may be strings or ObjectIds, so compare them as strings
    const has = (list, target) => list.some((item) => String(item) === target);
    const without = (list, target) =>
      list.filter((item) => String(item) !== target);

    if (has(user.friends, friendId)) {
      user.friends = without(user.friends, friendId);
      friend.friends = without(friend.friends, id);
    } else {
      user.friends.push(friendId);
      if (!has(friend.friends, id)) friend.friends.push(id);
    }
    await user.save();
    await friend.save();

    const friends = await Promise.all(
      user.friends.map((id) => User.findById(id))
    );
    const formatted = friends.map(
      ({ _id, firstName, lastName, occupation, location, picturePath }) => {
        return {
          _id,
          firstName,
          lastName,
          occupation,
          location,
          picturePath,
        };
      }
    );
    res.status(200).json(formatted);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
