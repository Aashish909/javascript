vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int,int> idx;             // value -> index already seen
    for (int i = 0; i < (int)nums.size(); ++i) {
        int need = target - nums[i];        // value needed to reach target
        if (idx.count(need))                // if we've seen the needed value
            return {idx[need], i};          // return pair of indices
        idx[nums[i]] = i;                   // store current value's index
    }
    return {};                              // empty if no solution
}

int main() {
    vector<int> nums = {2,7,11,15};
    int target = 9;
    auto ans = twoSum(nums, target);        // expected {0,1}
    if (!ans.empty()) cout << ans[0] << " " << ans[1] << "\n";
    else cout << "No pair\n";
}