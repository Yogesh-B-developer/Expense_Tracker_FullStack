package com.example.demo.service;



import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.demo.dto.ExpenseDto.CreateRequest;
import com.example.demo.dto.ExpenseDto.Response;
import com.example.demo.dto.ExpenseDto.SummaryResponse;
import com.example.demo.dto.ExpenseDto.UpdateRequest;
import com.example.demo.entity.Expense;
import com.example.demo.entity.Expense.Category;
import com.example.demo.entity.User;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.ExpenseRepository;
import com.example.demo.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    // Fetch user from DB using email extracted from JWT
    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found: " + email));
    }

    // Convert Expense entity to Response DTO
    private Response toResponse(Expense expense) {
        return Response.builder()
                .id(expense.getId())
                .title(expense.getTitle())
                .description(expense.getDescription())
                .amount(expense.getAmount())
                .category(expense.getCategory())
                .date(expense.getDate())
                .createdAt(expense.getCreatedAt())
                .updatedAt(expense.getUpdatedAt())
                .build();
    }

    // CREATE
    @Transactional
    public Response createExpense(CreateRequest request, String email) {
        User user = getUserByEmail(email);

        Expense expense = Expense.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .amount(request.getAmount())
                .category(request.getCategory())
                .date(request.getDate())
                .user(user)
                .build();

        return toResponse(expenseRepository.save(expense));
    }

    // GET ALL (for this user only)
    @Transactional(readOnly = true)
    public List<Response> getAllExpenses(String email) {
        User user = getUserByEmail(email);
        return expenseRepository
                .findByUserIdOrderByDateDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // GET BY ID (user-scoped)
    @Transactional(readOnly = true)
    public Response getExpenseById(Long id, String email) {
        User user = getUserByEmail(email);
        Expense expense = expenseRepository
                .findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Expense", id));
        return toResponse(expense);
    }

    // UPDATE (partial — only update fields that are provided)
    @Transactional
    public Response updateExpense(Long id, UpdateRequest request, String email) {
        User user = getUserByEmail(email);
        Expense expense = expenseRepository
                .findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Expense", id));

        if (request.getTitle() != null)       expense.setTitle(request.getTitle());
        if (request.getDescription() != null) expense.setDescription(request.getDescription());
        if (request.getAmount() != null)      expense.setAmount(request.getAmount());
        if (request.getCategory() != null)    expense.setCategory(request.getCategory());
        if (request.getDate() != null)        expense.setDate(request.getDate());

        return toResponse(expenseRepository.save(expense));
    }

    // DELETE (user-scoped)
    @Transactional
    public void deleteExpense(Long id, String email) {
        User user = getUserByEmail(email);
        Expense expense = expenseRepository
                .findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Expense", id));
        expenseRepository.delete(expense);
    }

    // GET BY CATEGORY
    @Transactional(readOnly = true)
    public List<Response> getExpensesByCategory(Category category, String email) {
        User user = getUserByEmail(email);
        return expenseRepository
                .findByUserIdAndCategoryOrderByDateDesc(user.getId(), category)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // GET BY DATE RANGE
    @Transactional(readOnly = true)
    public List<Response> getExpensesByDateRange(LocalDate startDate, LocalDate endDate, String email) {
        User user = getUserByEmail(email);
        return expenseRepository
                .findByUserIdAndDateRange(user.getId(), startDate, endDate)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // SUMMARY: total, monthly, category breakdown, count
    @Transactional(readOnly = true)
    public SummaryResponse getSummary(String email) {
        User user = getUserByEmail(email);
        Long userId = user.getId();

        BigDecimal totalExpenses = expenseRepository.getTotalExpenseByUserId(userId);

        List<Object[]> rawBreakdown = expenseRepository.getExpenseSummaryByCategory(userId);
        Map<String, BigDecimal> categoryBreakdown = new LinkedHashMap<>();
        for (Object[] row : rawBreakdown) {
            categoryBreakdown.put(row[0].toString(), (BigDecimal) row[1]);
        }

        LocalDate now = LocalDate.now();
        BigDecimal currentMonthTotal = expenseRepository.getMonthlyTotal(
                userId, now.getMonthValue(), now.getYear()
        );

        long totalCount = expenseRepository.countByUserId(userId);

        return SummaryResponse.builder()
                .totalExpenses(totalExpenses != null ? totalExpenses : BigDecimal.ZERO)
                .categoryBreakdown(categoryBreakdown)
                .currentMonthTotal(currentMonthTotal != null ? currentMonthTotal : BigDecimal.ZERO)
                .totalCount(totalCount)
                .build();
    }
}
